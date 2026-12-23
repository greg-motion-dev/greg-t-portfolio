import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

interface MotionClip {
  readonly id: string;
  readonly source: string;
  readonly start?: number;
  readonly poster: number;
  readonly edge?: number;
  readonly crf?: number;
}

interface MotionStill {
  readonly id: string;
  readonly source: string;
  readonly at?: number;
  readonly portraitCrop?: boolean;
}

const projectRoot = resolve(import.meta.dirname, "..");
const maxEdge = 1280;
const defaultCrf = 26;
const maxClipBytes = 15 * 1024 * 1024;

const clips = [
  { id: "zukunft-sichern-1", source: "01_ECF_Zukunft_Sichern_DE_Facebook_Ads_2020/zukunft_sichern_zeit_ECF_1.mp4", poster: 8 },
  { id: "zukunft-sichern-2", source: "01_ECF_Zukunft_Sichern_DE_Facebook_Ads_2020/zukunft_sichern_zeit_ECF_2.mp4", poster: 8 },
  { id: "zukunft-sichern-3", source: "01_ECF_Zukunft_Sichern_DE_Facebook_Ads_2020/zukunft_sichern_zeit_ECF_3.mp4", poster: 4 },
  { id: "zukunft-sichern-4", source: "01_ECF_Zukunft_Sichern_DE_Facebook_Ads_2020/zukunft_sichern_zeit_ECF_4.mp4", poster: 4 },
  { id: "skyscanner-preisalarm", source: "02_Skyscanner_DE_App_Explainers_2017/Skyscanner_DE_Preisalarm_Explainer.mp4", poster: 6 },
  { id: "skyscanner-flugsuche", source: "02_Skyscanner_DE_App_Explainers_2017/Skyscanner_DE_App_Flugsuche_Explainer.mp4", poster: 6 },
  { id: "skyscanner-alle-orte", source: "02_Skyscanner_DE_App_Explainers_2017/Skyscanner_DE_Alle_Orte_Suche_Explainer.mp4", poster: 6 },
  { id: "spbf-explainer", source: "03_GSCC_Stop_Pointless_Business_Flights_2021/SPBF_Can_Big_Tech_Stop_Flying_Explainer_16x9.mp4", poster: 0 },
  { id: "spbf-explainer-square", source: "03_GSCC_Stop_Pointless_Business_Flights_2021/SPBF_Can_Big_Tech_Stop_Flying_Explainer_1x1.mp4", poster: 0, edge: 720 },
  { id: "spbf-text-ad", source: "03_GSCC_Stop_Pointless_Business_Flights_2021/SPBF_Digital_Class_Text_Ad_20s_16x9.mp4", poster: 6 },
  { id: "polycrisis-logo-intro", source: "10_Meliore_Polycrisis/polycrisis_logo_intro.mp4", poster: 6 },
  { id: "polycrisis-brics-2025", source: "10_Meliore_Polycrisis/polycrisis_leaders.mp4", poster: 10 },
  { id: "polycrisis-the-crisis", source: "10_Meliore_Polycrisis/polycrisis_head_of_states.mp4", poster: 4.5 },
  { id: "drakensang-bone-wings", source: "08_Drakensang_Online/videoplayback (2).mp4", poster: 9 },
  { id: "drakensang-feathered-wings", source: "08_Drakensang_Online/videoplayback (3).mp4", poster: 9 },
  { id: "drakensang-bone-dragon", source: "08_Drakensang_Online/videoplayback (4).mp4", poster: 9 },
  { id: "lancet-countdown", source: "04_GSCC_Lancet_Countdown_2020_CHECK_ROLE/Lancet_Countdown_Main_1x1_subs_EN.mp4", poster: 32, edge: 720 },
  { id: "nexr-apr13", source: "05_NEXR_Show_Promos_2021/NEXR_Show_Promo_APR13.mp4", start: 4.4, poster: 3 },
  { id: "nexr-apr28", source: "05_NEXR_Show_Promos_2021/APR_28.mp4", poster: 7.5 },
  { id: "nexr-jun07", source: "05_NEXR_Show_Promos_2021/JUN_07.mp4", poster: 14 },
  { id: "nexr-apr19", source: "05_NEXR_Show_Promos_2021/APR_19.mp4", start: 3.6, poster: 2.5 },
  { id: "propriopoly-le-jeu", source: "09_Meliore_MONOPOLY/Propriopoly_1_Le_jeu_son_v2.mp4", poster: 6, edge: 1080, crf: 28 },
  { id: "propriopoly-les-regles", source: "09_Meliore_MONOPOLY/Propriopoly_2_Les_regles_son_v2.mp4", poster: 6, edge: 1080, crf: 31 },
] as const satisfies readonly MotionClip[];

const stills = [
  { id: "drakensang-fire-gnome", source: "08_Drakensang_Online/10685329_811334615579941_8419738951033896244_n.jpg" },
  { id: "drakensang-armored-tiger", source: "08_Drakensang_Online/11953049_951751634871571_1627346202785054639_n.png" },
  { id: "drakensang-white-tiger", source: "08_Drakensang_Online/11987058_951752758204792_4390023850128897033_n.png" },
  { id: "propriopoly-1", source: "09_Meliore_MONOPOLY/144ppi/SLIDE_1_1080x1350.png" },
  { id: "propriopoly-2", source: "09_Meliore_MONOPOLY/144ppi/SLIDE_4_1080x1350.png" },
  { id: "propriopoly-3", source: "09_Meliore_MONOPOLY/144ppi/Rules_1_1080x1350.png" },
  { id: "propriopoly-4", source: "09_Meliore_MONOPOLY/144ppi/SLIDE_2.png", portraitCrop: true },
] as const satisfies readonly MotionStill[];

const { values: options } = parseArgs({
  options: {
    source: {
      type: "string",
      default: join(homedir(), "Desktop", "portfolio-content", "Profile Motion Designer"),
    },
    out: { type: "string", default: join(projectRoot, "public", "media", "motion") },
    only: { type: "string" },
  },
});

function scaleFilter(edge: number = maxEdge): string {
  return `scale='if(gte(iw,ih),min(${edge},iw),-2)':'if(gte(iw,ih),-2,min(${edge},ih))'`;
}

function run(args: readonly string[]): void {
  const result = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (result.status !== 0) {
    throw new Error(`ffmpeg failed: ${args.join(" ")}`);
  }
}

function sourcePath(relative: string): string {
  const path = join(options.source, relative);
  if (!existsSync(path)) {
    throw new Error(`Source not found: ${path}`);
  }
  return path;
}

function encodeClip(clip: MotionClip): string {
  const input = sourcePath(clip.source);
  const trim = clip.start === undefined ? [] : ["-ss", String(clip.start)];
  const video = join(options.out, `${clip.id}.mp4`);
  run([
    ...trim, "-i", input,
    "-vf", scaleFilter(clip.edge),
    "-c:v", "libx264", "-preset", "slow", "-crf", String(clip.crf ?? defaultCrf), "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "96k",
    "-movflags", "+faststart",
    video,
  ]);
  run(["-ss", String(clip.poster), "-i", video, "-frames:v", "1", "-q:v", "4", join(options.out, `${clip.id}.jpg`)]);
  const bytes = statSync(video).size;
  if (bytes > maxClipBytes) {
    throw new Error(`${clip.id}.mp4 is ${(bytes / 1048576).toFixed(1)} MB, over the ${maxClipBytes / 1048576} MB budget`);
  }
  return `${clip.id}.mp4 ${(bytes / 1048576).toFixed(1)} MB`;
}

function extractStill(still: MotionStill): string {
  const seek = still.at === undefined ? [] : ["-ss", String(still.at)];
  const output = join(options.out, `${still.id}.jpg`);
  const filters = still.portraitCrop ? `crop=trunc(ih*4/5/2)*2:ih,${scaleFilter()}` : scaleFilter();
  run([...seek, "-i", sourcePath(still.source), "-frames:v", "1", "-vf", filters, "-q:v", "4", output]);
  return `${still.id}.jpg ${(statSync(output).size / 1024).toFixed(0)} KB`;
}

const selected = (id: string): boolean => options.only === undefined || options.only.split(",").includes(id);

mkdirSync(options.out, { recursive: true });
for (const clip of clips.filter(({ id }) => selected(id))) {
  console.log(encodeClip(clip));
}
for (const still of stills.filter(({ id }) => selected(id))) {
  console.log(extractStill(still));
}
