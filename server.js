
const express = require("express");
const path = require("path");
const swaggerUiDist = require("swagger-ui-dist");
const { loadOpenApiFromUrl } = require("./services/openapiService");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Serve Swagger UI assets locally
app.use(
  "/swagger-ui",
  express.static(swaggerUiDist.getAbsoluteFSPath())
);

// Fetch and parse OpenAPI specification
app.post("/api/openapi", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        error: "Please provide a valid YAML or JSON URL."
      });
    }

    const specification = await loadOpenApiFromUrl(url);

    return res.json({
      success: true,
      specification
    });

  } catch (error) {
    console.error("OpenAPI error:", error.message);

    return res.status(400).json({
      error: error.message || "Unable to process the specification."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Swagger YAML Viewer running at http://localhost:${PORT}`);
});
