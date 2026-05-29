export function proxyUrl(url) {
  const cleanUrl = url.replace(/^https?:\/\//, "");
  return `https://r.jina.ai/http://${cleanUrl}`;
}

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchProxyWithRetry(url, { retries = 3, retryDelay = 1000 } = {}) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(proxyUrl(url));
      const text = await response.text();

      if (!response.ok) {
        throw new Error(`Proxy request failed with status ${response.status}: ${text.slice(0, 200)}`);
      }

      return text;
    } catch (error) {
      lastError = error;

      if (attempt === retries) {
        throw lastError;
      }

      await wait(retryDelay * (attempt + 1));
    }
  }

  throw lastError;
}

export async function fetchProxyText(url, options) {
  return fetchProxyWithRetry(url, options);
}

export async function fetchProxyJson(url, options) {
  const text = await fetchProxyText(url, options);
  const normalized = text.replace(/^.*?Markdown Content:\s*/s, "").trim();
  const firstJsonChar = normalized.search(/[\[{]/);

  if (firstJsonChar === -1) {
    throw new Error("No JSON payload found in proxy response");
  }

  const jsonSegment = normalized.slice(firstJsonChar);
  const firstChar = jsonSegment[0];
  const lastChar = firstChar === "[" ? "]" : "}";
  const endIndex = jsonSegment.lastIndexOf(lastChar);

  if (endIndex === -1) {
    throw new Error("Malformed JSON payload in proxy response");
  }

  const jsonText = jsonSegment.slice(0, endIndex + 1);
  return JSON.parse(jsonText);
}
