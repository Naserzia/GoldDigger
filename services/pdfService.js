import { investmentEvents } from "../events/investmentEvents.js";

export const generateInvestmentPDF = async investment => {
  try {
    console.log("Generating PDF for:", investment.id);

    const response = await fetch("https://api.pdfmonkey.io/api/v1/documents", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PDFMONKEY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        document: {
          document_template_id: process.env.PDFMONKEY_TEMPLATE_ID,
          status: "pending",
          payload: {
            investment,
          },
        },
      }),
    });

    const data = await response.json();

    console.log("PDFMonkey status:", response.status);
    console.log("PDFMonkey response:", data);

    if (!response.ok) {
      throw new Error(`PDFMonkey request failed: ${response.status}`);
    }

    const docId = data.id || data.document?.id || data.document?.document_id;
    if (!docId) {
      throw new Error(
        "Could not obtain PDF document id from PDFMonkey response",
      );
    }

    // Poll for the generated PDF (wait for a download URL)
    const maxAttempts = 12;
    const delayMs = 1000;
    let pdfUrl = null;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const statusResp = await fetch(
        `https://api.pdfmonkey.io/api/v1/documents/${docId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${process.env.PDFMONKEY_API_KEY}`,
            "Content-Type": "application/json",
          },
        },
      );

      const statusData = await statusResp.json();
      console.log(
        `PDF status check (${attempt + 1}):`,
        statusResp.status,
        statusData,
      );

      if (statusResp.ok) {
        pdfUrl =
          statusData.document?.download_url ||
          statusData.download_url ||
          statusData.document?.download_urls?.[0];
        if (pdfUrl) break;
      } else {
        console.warn(
          "PDF status check returned non-ok status:",
          statusResp.status,
        );
      }

      await new Promise(r => setTimeout(r, delayMs));
    }

    if (!pdfUrl) {
      throw new Error("PDF was not generated within expected time");
    }

    console.log("PDF generated:", pdfUrl);

    return { pdfUrl, docId };
  } catch (error) {
    console.error("PDF generation failed:", error);
    throw error;
  }
};
