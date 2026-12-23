import { writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { devServerOrigin, fail, withChromePage } from "./chrome.ts";

interface PrintStreamResult {
  readonly stream: string;
}

interface StreamChunk {
  readonly data: string;
  readonly base64Encoded?: boolean;
  readonly eof: boolean;
}

const streamChunkBytes = 1024 * 1024;

const projectRoot = resolve(import.meta.dirname, "..");
const portfolioLocales = {
  en: { path: "/portfolio", fileName: "greg-telakis-portfolio.pdf" },
  de: { path: "/de/portfolio", fileName: "greg-telakis-portfolio-de.pdf" },
} as const;
const portfolioProfiles = {
  "product-design": { path: "/product-design/portfolio", fileName: "greg-telakis-portfolio-product-design.pdf" },
  energy: { path: "/energy/portfolio", fileName: "greg-telakis-portfolio-energy.pdf" },
} as const;
const slideWidthPx = 1123;
const slideHeightPx = 794;
const jpegOnlyAccept = "text/html,image/jpeg,image/png,*/*;q=0.8";

const { values: options } = parseArgs({
  options: {
    locale: { type: "string", default: "en" },
    profile: { type: "string" },
    url: { type: "string" },
    out: { type: "string" },
    scale: { type: "string", default: "2" },
  },
});

const readyScript = `(async () => {
  await document.fonts.ready;
  const images = [...document.images];
  images.forEach((image) => { image.loading = "eager"; });
  await Promise.all(images.map((image) => image.complete ? null : new Promise((done) => {
    image.addEventListener("load", done, { once: true });
    image.addEventListener("error", done, { once: true });
  })));
  return images.filter((image) => image.naturalWidth === 0).map((image) => image.currentSrc || image.src);
})()`;

const overflowScript = `(() => {
  const slides = [...document.querySelectorAll("[data-slide]")];
  const problems = [];
  slides.forEach((slide, index) => {
    const box = slide.getBoundingClientRect();
    const footer = slide.querySelector("footer");
    const floor = footer ? footer.getBoundingClientRect().top : box.bottom;
    const elements = slide.querySelectorAll("p, h1, h2, h3, li, a, span, figcaption, [data-frame]");
    for (const element of elements) {
      if (footer && footer.contains(element)) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const outside =
        rect.bottom > floor + 1 ||
        rect.right > box.right + 1 ||
        rect.left < box.left - 1 ||
        rect.top < box.top - 1;
      const hidden = getComputedStyle(element).overflow === "hidden";
      const clipped =
        hidden &&
        (element.scrollHeight > element.clientHeight + 2 || element.scrollWidth > element.clientWidth + 2);
      if (outside || clipped) {
        const label = (element.textContent || "").trim() || element.querySelector("img")?.alt || "frame";
        problems.push("page " + (index + 1) + ": " + label.slice(0, 60));
        break;
      }
    }
  });
  return JSON.stringify({ count: slides.length, problems });
})()`;

function isPortfolioProfile(value: string): value is keyof typeof portfolioProfiles {
  return Object.hasOwn(portfolioProfiles, value);
}

function isPortfolioLocale(value: string): value is keyof typeof portfolioLocales {
  return Object.hasOwn(portfolioLocales, value);
}

async function main(): Promise<void> {
  if (!isPortfolioLocale(options.locale)) {
    fail(`Unknown locale "${options.locale}". Use ${Object.keys(portfolioLocales).join(" or ")}.`);
  }
  if (options.profile !== undefined && !isPortfolioProfile(options.profile)) {
    fail(`Unknown profile "${options.profile}". Use ${Object.keys(portfolioProfiles).join(" or ")}.`);
  }
  const target =
    options.profile !== undefined && isPortfolioProfile(options.profile)
      ? portfolioProfiles[options.profile]
      : portfolioLocales[options.locale];
  const url = options.url ?? `${devServerOrigin}${target.path}`;
  const outPath = resolve(options.out ?? join(projectRoot, "public", target.fileName));
  const scale = Number(options.scale);

  const { pdf, pages } = await withChromePage(async (page) => {
    await page.send("Emulation.setDeviceMetricsOverride", {
      width: slideWidthPx,
      height: slideHeightPx,
      deviceScaleFactor: scale,
      mobile: false,
    });
    await page.send("Network.enable");
    await page.send("Network.setExtraHTTPHeaders", { headers: { Accept: jpegOnlyAccept } });
    await page.open(url);

    const broken = await page.evaluate(readyScript);
    if (Array.isArray(broken) && broken.length > 0) {
      fail(`Images failed to load: ${broken.join(", ")}`);
    }

    const report = await page.evaluate(overflowScript);
    const { count, problems } = JSON.parse(String(report)) as {
      readonly count: number;
      readonly problems: readonly string[];
    };
    if (count === 0) {
      fail(`No portfolio found at ${url}. Start the site with npm run dev or npm run start.`);
    }
    if (problems.length > 0) {
      fail(`Content overflows its page:\n  ${problems.join("\n  ")}`);
    }

    const { stream } = await page.send<PrintStreamResult>("Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
      transferMode: "ReturnAsStream",
    });
    const chunks: Buffer[] = [];
    let finished = false;
    while (!finished) {
      const chunk = await page.send<StreamChunk>("IO.read", {
        handle: stream,
        size: streamChunkBytes,
      });
      chunks.push(Buffer.from(chunk.data, chunk.base64Encoded === true ? "base64" : "latin1"));
      finished = chunk.eof;
    }
    await page.send("IO.close", { handle: stream });
    return { pdf: Buffer.concat(chunks), pages: count };
  });

  await writeFile(outPath, pdf);
  const sizeMb = (pdf.byteLength / 1024 / 1024).toFixed(2);
  console.log(`✓ Portfolio saved to ${outPath} (${pages} pages, ${sizeMb} MB)`);
}

try {
  await main();
} catch (error) {
  console.error(`✗ ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
