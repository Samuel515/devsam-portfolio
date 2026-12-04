import type { Guide } from "./types";
import { guide as markdownReader } from "./markdown-reader";
import { guide as imageConverter } from "./image-converter";
import { guide as pdfToImage } from "./pdf-to-image";
import { guide as imageCompressor } from "./image-compressor";
import { guide as pdfToolkit } from "./pdf-toolkit";

// Long-form guides by hub slug.
export const guides: Record<string, Guide> = {
  "markdown-reader": markdownReader,
  "image-converter": imageConverter,
  "pdf-to-image": pdfToImage,
  "image-compressor": imageCompressor,
  "pdf-toolkit": pdfToolkit,
};
