// @ts-ignore
// TODO: use this type
type ExtractionRequest = { tabId?: number };

function collectPageData() {
  // lightweight text extraction (visible text)
  const bodyText = document.body ? document.body.innerText : "";
  const metaTitle = document.title || "";
  const metaOgTitle =
    document
      .querySelector('meta[property="og:title"]')
      ?.getAttribute("content") || "";
  const url = location.href;

  // simple form info gather
  const forms = Array.from(document.forms).map((form) => {
    const inputs = Array.from(
      form.querySelectorAll("input, textarea, select"),
    ).map((el) => {
      const input = el as HTMLInputElement;
      return {
        type: input.type || input.tagName.toLowerCase(),
        name: input.name || null,
        id: input.id || null,
        placeholder: input.placeholder || null,
        autocomplete: input.autocomplete || null,
        label:
          document.querySelector(`label[for="${input.id}"]`)?.textContent ||
          null,
      };
    });
    return {
      action: (form as HTMLFormElement).action || null,
      inputs,
    };
  });

  return {
    bodyText,
    metaTitle,
    metaOgTitle,
    url,
    forms,
    htmlSnapshot: document.documentElement.outerHTML.slice(0, 300_000),
  };
}

async function askBackgroundToExtract() {
  const payload = collectPageData();
  // Send to background for LLM extraction
  chrome.runtime.sendMessage(
    { type: "EXTRACT_JOB_DATA", payload },
    (response) => {
      // Optionally show a simple overlay or send the structured data to popup
      console.log("Extract response:", response);
    },
  );
}

// You can also activate via a keyboard or clicking the extension icon and then call askBackgroundToExtract()
askBackgroundToExtract();
