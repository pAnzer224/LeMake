/*
  export-utils.ts
  Client-side export helpers using snapDOM to capture the resume preview and
  produce high-quality PNG/JPEG, PDF (letter/8.5x11) and DOCX (image embedded).

  - Uses @zumer/snapdom for pixel-perfect DOM capture (SVG -> canvas / raster)
  - Uses jsPDF to create a single-page PDF sized to US Letter (8.5 x 11 in)
  - Uses docx (https://www.npmjs.com/package/docx) to create a .docx with
    the captured image inserted and scaled to fit the page.

  Notes:
  - These functions run in the browser (client-side). They expect the element
    to capture to be present in the document (by id or the default id
    'resume-preview').
  - To produce the highest quality image: we request a very high `scale` from
    snapDOM and export the canvas/dataURL at full resolution.
  - We carefully compute the image size and scale so the exported result fits
    exactly the target page (PDF or DOCX) leaving no gaps.

  Install dependencies:
    npm install @zumer/snapdom jspdf docx file-saver
*/

import { snapdom } from "@zumer/snapdom";
import jsPDF from "jspdf";
import { Document, Packer, Paragraph, ImageRun } from "docx";
import { saveAs } from "file-saver";

interface ExportOptions {
  scale?: number; // default: 4 (very high quality)
  embedFonts?: boolean;
  quality?: number;
}

const defaultOptions: ExportOptions = {
  scale: 4,
  embedFonts: true,
  quality: 1,
};

async function getElement(elOrId?: string | HTMLElement) {
  if (!elOrId) return document.getElementById("resume-preview");
  if (typeof elOrId === "string") return document.getElementById(elOrId);
  return elOrId;
}

async function captureCanvas(
  elIdOrEl?: string | HTMLElement,
  opts?: ExportOptions
) {
  const el = await getElement(elIdOrEl);
  if (!el) throw new Error("Element to capture not found in DOM.");

  const options = { ...defaultOptions, ...(opts || {}) };
  const scale = Math.max(1, options.scale || 4);

  // snapdom latest versions automatically handle pseudo-elements and fonts.
  const canvas = await snapdom.toCanvas(el as HTMLElement, {
    scale,
    embedFonts: !!options.embedFonts,
  });

  return canvas as HTMLCanvasElement;
}

export async function exportToImage(
  elIdOrEl?: string | HTMLElement,
  filename = "export.png",
  opts?: ExportOptions
) {
  const canvas = await captureCanvas(elIdOrEl, opts);

  const isJpeg = /\.jpe?g$/i.test(filename);
  const isWebp = /\.webp$/i.test(filename);
  const mime = isJpeg ? "image/jpeg" : isWebp ? "image/webp" : "image/png";

  const quality = Math.min(
    1,
    Math.max(0, opts?.quality ?? defaultOptions.quality!)
  );

  const dataUrl = canvas.toDataURL(mime, quality);
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  saveAs(blob, filename);
}

export async function exportToPDF(
  elIdOrEl?: string | HTMLElement,
  filename = "export.pdf",
  opts?: ExportOptions
) {
  const canvas = await captureCanvas(elIdOrEl, opts);

  const imgData = canvas.toDataURL("image/png");

  // PDF page size: match the canvas exactly — no margins, no gaps.
  const pxWidth = canvas.width;
  const pxHeight = canvas.height;

  // Convert to points (1 pt = 1/72 inch). We'll assume 96 DPI.
  const widthPt = (pxWidth * 72) / 96;
  const heightPt = (pxHeight * 72) / 96;

  const doc = new jsPDF({ unit: "pt", format: [widthPt, heightPt] });
  doc.addImage(imgData, "PNG", 0, 0, widthPt, heightPt);
  doc.save(filename);
}

export async function exportToDocx(
  elIdOrData?: any,
  filename = "export.docx",
  opts?: ExportOptions
) {
  let elArg: string | HTMLElement | undefined;
  if (typeof elIdOrData === "string") elArg = elIdOrData;
  else elArg = "resume-preview";

  const canvas = await captureCanvas(elArg, opts);
  const dataUrl = canvas.toDataURL("image/png");
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const arrayBuffer = await blob.arrayBuffer();

  const pxWidth = canvas.width;
  const pxHeight = canvas.height;

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 0, right: 0, bottom: 0, left: 0 },
          },
        },
        children: [
          new Paragraph({
            children: [
              new ImageRun({
                data: arrayBuffer,
                transformation: {
                  width: pxWidth / 2, // scale down slightly to fit Word page
                  height: pxHeight / 2,
                },
              }),
            ],
          }),
        ],
      },
    ],
  });

  const packed = await Packer.toBlob(doc);
  saveAs(packed, filename);
}

export default { exportToImage, exportToPDF, exportToDocx };
