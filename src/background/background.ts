// eslint-ignore
chrome.runtime.onMessage.addListener(
  async (msg: any, sender: any, sendResponse) => {
    if (msg.type === "EXTRACT_JOB_DATA") {
      const page = msg.payload; // bodyText, metaTitle, url, htmlSnapshot
      try {
        console.log(`Sender: ${sender}`);
        const structured = await callLLMExtract(page);
        // Optionally save to local storage
        // await saveLocally(structured);
        sendResponse({ ok: true, data: structured });
        // Also push to Google Sheets or queue it
        pushToSheets(structured);
      } catch (err) {
        sendResponse({ ok: false, error: String(err) });
      }
      // indicate we'll respond asynchronously
      return true;
    }
  },
);

async function callLLMExtract(pageData: any) {
  // Build a prompt that asks the LLM to extract fields into JSON.
  const prompt = `
You are an assistant that extracts job application metadata from page text.
Return ONLY JSON with keys: job_title, company, location, salary, employment_type, description_snippet, apply_url, contact_email.
Here is the page content and URL:
URL: ${pageData.url}
TITLE: ${pageData.metaTitle}
CONTENT: ${pageData.bodyText.slice(0, 12000)}
HTML_SNIPPET: ${pageData.htmlSnapshot.slice(0, 12000)}
Respond with JSON.
  `;

  // Example fetch to an LLM endpoint (replace with your provider + auth)
  const apiKey = await getApiKeyFromStorage(); // implement secure storage
  const resp = await fetch(
    "https://api.your-llm-provider.example/v1/generate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ prompt, max_tokens: 800 }),
    },
  );
  const j = await resp.json();
  // Example: j.output_text or j.choices[0].text depending on provider
  const text = j.output_text ?? j.choices?.[0]?.text ?? JSON.stringify(j);
  // parse JSON robustly
  try {
    const parsed = JSON.parse(text.trim());
    return parsed;
  } catch {
    // If LLM returned some explanatory text + JSON, try to extract JSON substring
    const match = text.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("LLM response not JSON");
  }
}

async function pushToSheets(structured: any) {
  const accessToken: string = "TODO";
  const spreadsheetId: string = "TODO";

  return appendToSheet(accessToken, spreadsheetId, structured);
}

async function appendToSheet(
  accessToken: string,
  spreadsheetId: string,
  values: string[][],
) {
  const range = "Sheet1!A1"; // use append endpoint
  const params = new URLSearchParams({ valueInputOption: "RAW" });
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?${params}`;

  const resp = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values }),
  });
  if (!resp.ok) throw new Error(await resp.text());
  return resp.json();
}

async function getApiKeyFromStorage() {
  return "TODO";
}
