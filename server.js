import http from "http";

import { handleGetGoldPrice } from "./handlers/handleGetGoldPrice.js";

import { sendFile } from "./utils/sendFile.js";
import { getFilePath } from "./utils/getFilePath.js";
import { sendJSONResponse } from "./utils/sendJSONResponse.js";
import { handleInvestment } from "./handlers/handleInvestment.js";
import "./listeners/index.js";
const PORT = process.env.PORT;
const APIKEY = process.env.PDFMONKEY_API_KEY;

const server = http.createServer(async (req, res) => {
  // API routes
  if (req.method === "GET" && req.url === "/api/gold-price") {
    await handleGetGoldPrice(req, res);
    return;
  }

  // Static files
  if (req.method === "GET") {
    try {
      const filePath = getFilePath(req.url);

      await sendFile(res, filePath);
      return;
    } catch (error) {
      sendJSONResponse(res, 404, {
        message: "File not found",
      });

      return;
    }
  }

  if (req.method === "POST" && req.url === "/api/investments") {
    await handleInvestment(req, res);
    return;
  }
  // Unsupported routes
  sendJSONResponse(res, 404, {
    message: "Route not found",
  });
});

server.listen(PORT, () => {
  console.log(`GoldDigger server running on port ${PORT}`);
  console.log(APIKEY);
});
