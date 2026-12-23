import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

interface CropBox {
  readonly width: number;
  readonly height: number;
  readonly x: number;
  readonly y: number;
}

interface LoopSegment {
  readonly source: string;
  readonly start: number;
  readonly seconds?: number;
  readonly still?: boolean;
  readonly crop?: CropBox;
  readonly invert?: boolean;
  readonly contrast?: number;
  readonly brightness?: number;
}

interface Rgb {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

const segments: readonly LoopSegment[] = [
  { source: "08_Drakensang_Online/videoplayback (2).mp4", start: 0.2 },
  { source: "10_Meliore_Polycrisis/polycrisis_logo_intro.mp4", start: 5, crop: { width: 220, height: 220, x: 490, y: 0 }, invert: true },
  { source: "03_GSCC_Stop_Pointless_Business_Flights_2021/SPBF_Can_Big_Tech_Stop_Flying_Explainer_1x1.mp4", start: 54.5, crop: { width: 680, height: 680, x: 200, y: 50 }, contrast: 1.8, brightness: -0.1 },
  { source: "04_GSCC_Lancet_Countdown_2020_CHECK_ROLE/GENERICS_OAKLAND.mp4", start: 62 },
  { source: "08_Drakensang_Online/videoplayback (2).mp4", start: 14, crop: { width: 560, height: 306, x: 40, y: 0 } },
  { source: "05_NEXR_Show_Promos_2021/NEXR_Show_Promo_APR27_1x1.mp4", start: 7.2 },
];

const segmentSeconds = 2.4;
const portrait: LoopSegment = {
  source: join("public", "images", "profile.jpg"),
  start: 0,
  seconds: 3.2,
  still: true,
  contrast: 1.7,
  brightness: 0.22,
};
const loopSegments = [...segments, portrait];
const fadeSeconds = 0.3;
const edge = 720;
const shadow: Rgb = { r: 7, g: 7, b: 9 };
const highlight: Rgb = { r: 224, g: 54, b: 143 };
const maxLoopBytes = 2 * 1024 * 1024;

const projectRoot = resolve(import.meta.dirname, "..");

const { values: options } = parseArgs({
  options: {
    source: {
      type: "string",
      default: join(homedir(), "Desktop", "portfolio-content", "Profile Motion Designer"),
    },
    out: { type: "string", default: join(projectRoot, "public", "media", "motion") },
  },
});

function run(args: readonly string[]): void {
  const result = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (result.status !== 0) {
    throw new Error(`ffmpeg failed: ${args.join(" ")}`);
  }
}

function secondsOf(segment: LoopSegment): number {
  return segment.seconds ?? segmentSeconds;
}

function sourcePath({ source, still }: LoopSegment): string {
  const path = join(still ? projectRoot : options.source, source);
  if (!existsSync(path)) {
    throw new Error(`Source not found: ${path}`);
  }
  return path;
}

function channelMap(from: number, to: number): string {
  return `${from}+val*${to - from}/255`;
}

function frameFilters(crop: CropBox | undefined): readonly string[] {
  if (crop === undefined) {
    return ["crop='min(iw,ih)':'min(iw,ih)'", `scale=${edge}:${edge}`];
  }
  const cropStep = `crop=${crop.width}:${crop.height}:${crop.x}:${crop.y}`;
  return crop.width === crop.height
    ? [cropStep, `scale=${edge}:${edge}`]
    : [cropStep, `scale=${edge}:-2`, `pad=${edge}:${edge}:(ow-iw)/2:(oh-ih)/2:black`];
}

function segmentFilter(segment: LoopSegment, index: number): string {
  const steps = [
    ...frameFilters(segment.crop),
    "fps=30",
    "format=gray",
    ...(segment.invert ? ["negate"] : []),
    `eq=contrast=${segment.contrast ?? 1.15}:brightness=${segment.brightness ?? 0}`,
    `fade=t=in:st=0:d=${fadeSeconds}`,
    `fade=t=out:st=${secondsOf(segment) - fadeSeconds}:d=${fadeSeconds}`,
    "setsar=1",
  ];
  return `[${index}:v]${steps.join(",")}[s${index}]`;
}

function duotoneFilter(): string {
  return [
    "format=rgb24",
    `lutrgb=r='${channelMap(shadow.r, highlight.r)}':g='${channelMap(shadow.g, highlight.g)}':b='${channelMap(shadow.b, highlight.b)}'`,
    "format=yuv420p",
  ].join(",");
}

function sizeLabel(path: string): string {
  const bytes = statSync(path).size;
  if (bytes > maxLoopBytes) {
    throw new Error(`${path} is ${(bytes / 1048576).toFixed(2)} MB, over the ${maxLoopBytes / 1048576} MB budget`);
  }
  return `${path} ${(bytes / 1024).toFixed(0)} KB`;
}

mkdirSync(options.out, { recursive: true });

const inputs = loopSegments.flatMap((segment) => [
  ...(segment.still ? ["-loop", "1", "-framerate", "30"] : ["-ss", String(segment.start)]),
  "-t", String(secondsOf(segment)), "-i", sourcePath(segment),
]);
const labels = loopSegments.map((_, index) => `[s${index}]`).join("");
const graph = [
  ...loopSegments.map(segmentFilter),
  `${labels}concat=n=${loopSegments.length}:v=1:a=0,${duotoneFilter()}[loop]`,
].join(";");

const portraitStart = segments.reduce((total, segment) => total + secondsOf(segment), 0);
const posterAt = portraitStart + secondsOf(portrait) / 2;

const mp4 = join(options.out, "hero-loop.mp4");
const webm = join(options.out, "hero-loop.webm");
const poster = join(options.out, "hero-loop.jpg");

run([
  ...inputs, "-filter_complex", graph, "-map", "[loop]", "-an",
  "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-profile:v", "high", "-pix_fmt", "yuv420p",
  "-movflags", "+faststart", mp4,
]);
run(["-i", mp4, "-an", "-c:v", "libvpx-vp9", "-crf", "40", "-b:v", "0", "-row-mt", "1", "-deadline", "good", "-cpu-used", "4", webm]);
run(["-ss", String(posterAt), "-i", mp4, "-frames:v", "1", "-q:v", "4", poster]);

for (const path of [mp4, webm, poster]) {
  console.log(sizeLabel(path));
}
