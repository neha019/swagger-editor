
async function generateSwagger() {
  const urlInput = document.getElementById("yamlUrl");
  const button = document.getElementById("generateBtn");
  const status = document.getElementById("status");
  const swaggerSection = document.getElementById("swaggerSection");

  const url = urlInput.value.trim();

  if (!url) {
    status.textContent = "Please enter a YAML or JSON URL.";
    status.className = "status error";
    return;
  }

  button.disabled = true;
  button.textContent = "Loading...";
  status.textContent = "Fetching and validating specification...";
  status.className = "status loading";

  try {
    const response = await fetch("/api/openapi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to generate Swagger.");
    }

    // Clear previous Swagger documentation
    document.getElementById("swagger-ui").innerHTML = "";

    // Render Swagger UI
    SwaggerUIBundle({
      spec: result.specification,
      dom_id: "#swagger-ui",
      deepLinking: true,
      presets: [
        SwaggerUIBundle.presets.apis
      ],
      layout: "BaseLayout",
      filter: true,
      displayRequestDuration: true
    });

    swaggerSection.style.display = "block";

    status.textContent = "Swagger documentation generated successfully!";
    status.className = "status success";

    swaggerSection.scrollIntoView({
      behavior: "smooth"
    });

  } catch (error) {
    status.textContent = error.message;
    status.className = "status error";

    swaggerSection.style.display = "none";

  } finally {
    button.disabled = false;
    button.textContent = "Generate Swagger";
  }
}

// Allow Enter key to generate documentation
document.getElementById("yamlUrl").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    generateSwagger();
  }
});
