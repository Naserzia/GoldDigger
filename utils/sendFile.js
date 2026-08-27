import fs from "fs/promises";
import { getContentType } from "./getContentType.js";

export const sendFile = async (res, filePath) => {
  const data = await fs.readFile(filePath); // Buffer for binary/text
  const contentType = getContentType(filePath);

  res.writeHead(200, {
    "Content-Type": contentType,
  });

  res.end(data);
};
