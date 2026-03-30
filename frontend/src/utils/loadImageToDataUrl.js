export function loadImageToDataUrl(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const dataUrl = canvas.toDataURL("image/jpeg");
        resolve(dataUrl);
      } catch (err) {
        console.error("Error converting image to data URL:", err);
        resolve(null);
      }
    };

    img.onerror = (err) => {
      console.warn("Could not load image for PDF:", err);
      resolve(null);
    };

    img.src = src;
  });
}
