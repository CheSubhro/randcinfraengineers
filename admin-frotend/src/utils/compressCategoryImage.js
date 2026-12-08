
export const compressCategoryImage = async (file) => {
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Please select a valid image");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size cannot exceed 5MB");
  }

  const supportedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!supportedTypes.includes(file.type)) {
    throw new Error("Only JPEG, PNG and WebP images are supported");
  }

  const bitmap = await createImageBitmap(file);

  const maxDimension = 1600;
  const scale = Math.min(
    1,
    maxDimension / Math.max(bitmap.width, bitmap.height)
  );

  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    bitmap.close();
    throw new Error("Image processing is not supported by this browser");
  }

  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error("Image compression failed"));
      },
      "image/webp",
      0.82
    );
  });

  const filename = file.name.replace(/\.[^.]+$/, "") + ".webp";

  return new File([blob], filename, {
    type: "image/webp",
    lastModified: Date.now(),
  });
};
