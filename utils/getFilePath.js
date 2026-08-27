import path from "node:path";

export const getFilePath = url => {
  if (url === "/") {
    return "./public/index.html";
  }

  return path.join("./public", url);
};
