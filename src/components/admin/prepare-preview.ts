import { MAX_PREVIEW_BYTES } from "@/lib/media-budget";

// An animated PNG contains acTL before its first image data chunk.
async function isStaticPng(file: File) {
  const bytes = new DataView(await file.slice(0, 65536).arrayBuffer());
  for (let offset = 8; offset + 8 <= bytes.byteLength;) {
    const type = bytes.getUint32(offset + 4);
    if (type === 0x6163544c) return false;
    if (type === 0x49444154) return true;
    offset += 12 + bytes.getUint32(offset);
  }
  return false;
}

export async function preparePreview(file: File): Promise<File> {
  if (file.size < 200_000 || file.size > MAX_PREVIEW_BYTES ||
      !["image/jpeg", "image/png"].includes(file.type) ||
      typeof createImageBitmap !== "function") return file;

  let bitmap: ImageBitmap | undefined;
  try {
    if (file.type === "image/png" && !(await isStaticPng(file))) return file;
    bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2048 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/webp", 0.9));
    if (!blob || blob.type !== "image/webp" || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: blob.type });
  } catch {
    return file;
  } finally {
    bitmap?.close();
  }
}
