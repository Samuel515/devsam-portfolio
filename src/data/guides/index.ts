import type { Guide } from "./types";
import { guide as markdownReader } from "./markdown-reader";
import { guide as imageConverter } from "./image-converter";
import { guide as pdfToImage } from "./pdf-to-image";
import { guide as imageCompressor } from "./image-compressor";
import { guide as pdfToolkit } from "./pdf-toolkit";
import { guide as qrCodeGenerator } from "./qr-code-generator";
import { guide as qrCodeScanner } from "./qr-code-scanner";
import { guide as devFormatter } from "./dev-formatter";
import { guide as codeMinifier } from "./code-minifier";
import { guide as javascriptObfuscator } from "./javascript-obfuscator";
import { guide as backgroundRemover } from "./background-remover";
import { guide as imageResizer } from "./image-resizer";
import { guide as pdfCompressor } from "./pdf-compressor";
import { guide as wordCounter } from "./word-counter";
import { guide as passwordGenerator } from "./password-generator";
import { guide as photoInspector } from "./photo-inspector";

// Long-form guides by hub slug.
export const guides: Record<string, Guide> = {
  "markdown-reader": markdownReader,
  "image-converter": imageConverter,
  "pdf-to-image": pdfToImage,
  "image-compressor": imageCompressor,
  "pdf-toolkit": pdfToolkit,
  "qr-code-generator": qrCodeGenerator,
  "qr-code-scanner": qrCodeScanner,
  "dev-formatter": devFormatter,
  "code-minifier": codeMinifier,
  "javascript-obfuscator": javascriptObfuscator,
  "background-remover": backgroundRemover,
  "image-resizer": imageResizer,
  "pdf-compressor": pdfCompressor,
  "word-counter": wordCounter,
  "password-generator": passwordGenerator,
  "photo-inspector": photoInspector,
};
