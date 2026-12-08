import { writeFile } from "node:fs/promises";
import path from "node:path";
import { test, type Page } from "@playwright/test";
import { alexQuinnId } from "../support/overlays";
import {
  newWorkspaceContext,
  signInToDemo,
  waitForStablePage,
} from "../support/workspace";

const outputDirectory = path.resolve("docs/screenshots");
const webpQuality = 0.9;

const screenshots = [
  { name: "public-home", route: "/", signedIn: false },
  { name: "demo-access", route: "/demo/access", signedIn: false },
  { name: "today", route: "/demo/dashboard", signedIn: true },
  { name: "schedule", route: "/demo/schedule", signedIn: true },
  {
    name: "patient-record",
    route: `/demo/patients/${alexQuinnId}`,
    signedIn: true,
  },
] as const;

/** Encodes a PNG as WebP with Chromium's canvas encoder, without extra dependencies. */
async function encodeWebp(encoderPage: Page, png: Buffer) {
  const dataUrl = await encoderPage.evaluate(
    async ({ base64, quality }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();

      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d")?.drawImage(image, 0, 0);

      return canvas.toDataURL("image/webp", quality);
    },
    { base64: png.toString("base64"), quality: webpQuality },
  );

  if (!dataUrl.startsWith("data:image/webp;base64,")) {
    throw new Error("Chromium did not encode the screenshot as WebP.");
  }

  return Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64");
}

for (const screenshot of screenshots) {
  test(screenshot.name, async ({ baseURL, browser }) => {
    const context = await newWorkspaceContext(browser, {
      baseURL: baseURL!,
      deviceScaleFactor: 2,
      locale: "en",
      scheme: "light",
      viewport: { height: 1000, width: 1440 },
    });

    try {
      const page = await context.newPage();

      if (screenshot.signedIn) {
        await signInToDemo(page, "en");
      }

      await page.goto(screenshot.route);
      await waitForStablePage(page);

      const png = await page.screenshot({
        animations: "disabled",
        caret: "hide",
      });
      const encoderPage = await context.newPage();
      const webp = await encodeWebp(encoderPage, png);

      await writeFile(
        path.join(outputDirectory, `${screenshot.name}.webp`),
        webp,
      );
    } finally {
      await context.close();
    }
  });
}
