
const yaml = require("js-yaml");

async function loadOpenApiFromUrl(inputUrl) {
  let parsedUrl;

  try {
    parsedUrl = new URL(inputUrl);
  } catch {
    throw new Error("Invalid URL.");
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are supported.");
  }

  // Prevent requests to local and private network addresses.
  await validatePublicHost(parsedUrl.hostname);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(parsedUrl, {
      signal: controller.signal,
      redirect: "error",
      headers: {
        Accept: "application/yaml, text/yaml, application/json, */*"
      }
    });

    if (!response.ok) {
      throw new Error(`Unable to fetch URL. HTTP ${response.status}`);
    }

    const contentType = response.headers.get("content-type") || "";

    if (
      !contentType.includes("yaml") &&
      !contentType.includes("json") &&
      !contentType.includes("text/plain") &&
      !contentType.includes("octet-stream")
    ) {
      throw new Error("Unsupported response content type.");
    }

    const text = await response.text();

    if (!text || text.length > 2 * 1024 * 1024) {
      throw new Error("Specification is empty or exceeds the 2 MB limit.");
    }

    let specification;

    try {
      specification = yaml.load(text, {
        schema: yaml.JSON_SCHEMA
      });
    } catch {
      throw new Error("Invalid YAML or JSON syntax.");
    }

    if (
      !specification ||
      typeof specification !== "object" ||
      Array.isArray(specification)
    ) {
      throw new Error("Invalid OpenAPI document.");
    }

    const validOpenApi =
      typeof specification.openapi === "string" &&
      specification.openapi.startsWith("3.");

    const validSwagger =
      specification.swagger === "2.0";

    if (!validOpenApi && !validSwagger) {
      throw new Error(
        "Unsupported specification. Provide OpenAPI 3.x or Swagger 2.0."
      );
    }

    if (
      !specification.info ||
      !specification.info.title ||
      !specification.paths ||
      typeof specification.paths !== "object"
    ) {
      throw new Error("Missing required OpenAPI fields: info or paths.");
    }

    return specification;

  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out.");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

async function validatePublicHost(hostname) {
  const dns = require("dns").promises;
  const net = require("net");
  const ipaddr = require("ipaddr.js");

  let addresses;

  try {
    if (net.isIP(hostname)) {
      addresses = [{ address: hostname }];
    } else {
      addresses = await dns.lookup(hostname, {
        all: true,
        verbatim: true
      });
    }
  } catch {
    throw new Error("Unable to resolve hostname.");
  }

  if (!addresses.length) {
    throw new Error("Hostname has no valid IP address.");
  }

  for (const item of addresses) {
    const address = ipaddr.parse(item.address);

    if (address.range() !== "unicast") {
      throw new Error("Requests to private or reserved IP addresses are blocked.");
    }
  }
}

module.exports = {
  loadOpenApiFromUrl
};
