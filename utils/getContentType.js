import path from "node:path";

export const getContentType = filePath => {
  const extension = path.extname(filePath);

  console.log(extension);

  const contentTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
  };

  return contentTypes[extension] || "application/octet-stream";
};
