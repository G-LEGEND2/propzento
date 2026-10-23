import multer from "multer";
import path from "path";
import fs from "fs";
import sharp from "sharp";

const uploadDir = path.resolve("api/uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) cb(null, true);
  else cb(new Error("Only image files allowed"), false);
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 8 * 1024 * 1024 },
});

export async function watermarkBuffer(buffer) {
  try {
    const image = sharp(buffer).rotate();
    const meta = await image.metadata();

    // Resize limits
    const maxW = 1400;
    const maxH = 1400;
    const width = Math.min(meta.width || maxW, maxW);
    const height = Math.min(meta.height || maxH, maxH);

    // Resize the image FIRST
    const resized = image.resize(width, height, {
      fit: "inside",
      withoutEnlargement: true,
    });

    // Get the ACTUAL new dimensions after resizing
    const resizedBuffer = await resized.toBuffer();
    const newMeta = await sharp(resizedBuffer).metadata();
    const finalWidth = newMeta.width;
    const finalHeight = newMeta.height;

    const fontSize = Math.max(30, Math.round(finalWidth * 0.06));

    // Draw the SVG using the NEW dimensions
    const svg = `
      <svg width="${finalWidth}" height="${finalHeight}" xmlns="http://www.w3.org/2000/svg">
        <style>
          .wm {
            fill: rgba(229, 228, 226, 0.65);
            font-family: Arial, Helvetica, sans-serif;
            font-weight: 900;
            font-size: ${fontSize}px;
            letter-spacing: 6px;
          }
        </style>
        <text x="${finalWidth - 30}" y="${finalHeight - 30}" text-anchor="end" class="wm"
          stroke="rgba(0,0,0,0.25)" stroke-width="2">PROPZENTO</text>
      </svg>
    `;

    return await sharp(resizedBuffer)
      .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
      .jpeg({ quality: 82 })
      .toBuffer();
  } catch (err) {
    console.error("Watermark error:", err.message);
    throw new Error("Could not process image. Try a smaller JPG.");
  }
}

export { uploadDir };
