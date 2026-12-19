# Swagger YAML Viewer

A Node.js and JavaScript web application that converts OpenAPI YAML, YML, and JSON specification URLs into interactive Swagger API documentation.

The application provides a simple interface where users enter an API specification URL and generate Swagger documentation without manually configuring Swagger UI.

It uses the official Swagger UI library to display API endpoints, request parameters, response schemas, authentication configurations, and interactive API testing functionality.

## 1. Project Overview

The primary objective of this project is to replicate the core functionality of Swagger documentation.

Users can provide a publicly accessible YAML or JSON specification URL. The application automatically:

- Accepts the specification URL.
- Fetches the YAML or JSON file through the Node.js backend.
- Parses the specification.
- Validates the OpenAPI document structure.
- Passes the parsed specification to Swagger UI.
- Displays interactive API documentation in the browser.

This eliminates the need to manually download API specification files or configure Swagger UI for every API project.

### Key Features

- **YAML URL import:** Load API specifications directly using a URL.
- **YML support:** Support files with `.yml` extensions.
- **JSON support:** Import OpenAPI specifications in JSON format.
- **OpenAPI 3.x support:** Process OpenAPI 3.x specifications.
- **Swagger 2.0 support:** Process Swagger 2.0 specifications.
- **Interactive documentation:** Display API endpoints and descriptions.
- **HTTP methods:** Support GET, POST, PUT, PATCH, DELETE, and other documented operations.
- **Try it out:** Execute API requests directly from Swagger UI.
- **Request parameters:** Display query parameters, path parameters, headers, and request bodies.
- **Response documentation:** Display response codes, descriptions, and schemas.
- **Authentication:** Render supported authentication configurations.
- **Responsive UI:** Provide a layout that works across desktop and mobile devices.
- **Error handling:** Display meaningful errors for invalid URLs, inaccessible files, unsupported content, and invalid specifications.

## 2. Technology Stack

| Technology | Purpose |
| --- | --- |
| Node.js | Backend JavaScript runtime |
| Express.js | Backend web framework and API routing |
| JavaScript | Frontend and backend programming |
| HTML5 | Frontend page structure |
| CSS3 | Application styling |
| js-yaml | YAML and JSON parsing |
| Swagger UI Dist | Swagger documentation rendering |
| ipaddr.js | IP address classification and network validation |
| Nodemon | Automatic server restart during development |

### Why Swagger UI?

Instead of implementing an API documentation renderer from scratch, the project uses the official Swagger UI distribution.

Swagger UI provides:

- API endpoint grouping.
- HTTP method visualization.
- Request and response documentation.
- Schema visualization.
- Authentication configuration.
- Interactive API execution.
- Expandable and collapsible API sections.

This significantly reduces development effort while providing a familiar Swagger experience.

## 3. Project Architecture

The application follows a simple client-server architecture.

```text
                  USER
                    |
                    v
          Swagger YAML Viewer
              Frontend
                    |
                    | Enter YAML URL
                    v
              Express API
                    |
                    | POST /api/openapi
                    v
          OpenAPI Processing Service
                    |
          +---------+---------+
          |                   |
          v                   v
      Fetch URL           Validate Host
          |                   |
          +---------+---------+
                    |
                    v
              Parse YAML/JSON
                    |
                    v
             Validate OpenAPI
                    |
                    v
           Return Specification
                    |
                    v
              Swagger UI
                    |
                    v
          Interactive API Docs
```

### Application Workflow

#### Step 1: User Input

The user enters a publicly accessible OpenAPI specification URL.

```text
https://example.com/openapi.yaml
```

#### Step 2: Frontend Request

The frontend sends the URL to the backend through an HTTP POST request.

```http
POST /api/openapi
Content-Type: application/json
```

Request body:

```json
{
  "url": "https://example.com/openapi.yaml"
}
```

#### Step 3: Backend Processing

The Express backend receives the request and calls the OpenAPI processing service.

The service:

- Validates the URL.
- Allows HTTP and HTTPS protocols.
- Checks that the hostname resolves to public IP addresses.
- Fetches the specification.
- Checks the response status and content type.
- Enforces a 2 MB response-size limit.
- Parses the YAML or JSON document.

#### Step 4: OpenAPI Validation

The application verifies that the specification contains:

- A supported OpenAPI 3.x or Swagger 2.0 version.
- An `info` object.
- An API title.
- A `paths` object.

Invalid documents are rejected with an appropriate error message.

#### Step 5: Swagger Rendering

The parsed specification is returned to the frontend, which passes it directly to Swagger UI:

```javascript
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
```

Swagger UI then generates the interactive API documentation.

## 4. Project Directory Structure

```text
swagger-yaml-viewer/
├── package.json
├── package-lock.json
├── server.js
├── README.md
├── services/
│   └── openapiService.js
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

### File Descriptions

| File | Description |
| --- | --- |
| `package.json` | Contains project metadata, dependencies, and scripts. |
| `package-lock.json` | Locks dependency versions for consistent installations. |
| `server.js` | Initializes Express and defines backend API routes. |
| `services/openapiService.js` | Fetches, parses, and validates OpenAPI specifications. |
| `public/index.html` | Defines the frontend structure. |
| `public/style.css` | Contains application styles and responsive layouts. |
| `public/app.js` | Handles user input, backend communication, and Swagger rendering. |
| `README.md` | Project documentation. |

## 5. Prerequisites

Before setting up the application, ensure that the following software is installed:

- Node.js 18 or later.
- npm (Node Package Manager).
- Visual Studio Code or another code editor.
- A modern web browser.

Verify Node.js:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

## 6. Installation and Setup

### Step 1: Create the Project Directory

```bash
mkdir swagger-yaml-viewer
cd swagger-yaml-viewer
```

### Step 2: Initialize the Node.js Project

```bash
npm init -y
```

This creates `package.json`.

### Step 3: Install Dependencies

Install the production dependencies:

```bash
npm install express js-yaml swagger-ui-dist ipaddr.js
```

Install Nodemon for development:

```bash
npm install --save-dev nodemon
```

### Step 4: Configure `package.json`

Configure the npm scripts:

```json
{
  "name": "swagger-yaml-viewer",
  "version": "1.0.0",
  "description": "Convert OpenAPI YAML URLs into interactive Swagger documentation",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

Keep the dependency declarations generated by npm when updating the package file.

### Step 5: Create the Project Folders

```bash
mkdir services
mkdir public
```

Create the required files:

```bash
touch server.js
touch services/openapiService.js
touch public/index.html
touch public/style.css
touch public/app.js
touch README.md
```

On Windows, these files can also be created directly in Visual Studio Code.

### Step 6: Implement the Backend

Create `server.js`.

The backend is responsible for:

- Initializing the Express server.
- Serving frontend resources.
- Serving Swagger UI assets.
- Exposing the `/api/openapi` endpoint.
- Handling incoming specification URLs.
- Returning parsed specifications to the frontend.
- Handling errors.

By default, the application runs on port `3000`.

### Step 7: Implement OpenAPI Processing

Create `services/openapiService.js`.

This module contains the `loadOpenApiFromUrl()` function. Its responsibilities include:

- Validating the supplied URL.
- Allowing only HTTP and HTTPS protocols.
- Resolving and checking public IP addresses.
- Fetching the specification.
- Handling request timeouts.
- Checking response status and content type.
- Limiting the response size.
- Parsing YAML and JSON.
- Validating OpenAPI 3.x and Swagger 2.0 documents.

The module rejects ordinary requests to private and reserved IP ranges.

### Step 8: Implement the Frontend

Create `public/index.html`.

The frontend provides:

- Application header.
- YAML URL input.
- Generate Swagger button.
- Status and error messages.
- Swagger UI rendering container.

### Step 9: Implement Frontend JavaScript

Create `public/app.js`.

The frontend JavaScript:

- Reads the entered URL.
- Validates that the URL is not empty.
- Sends a request to the backend.
- Receives the parsed specification.
- Initializes Swagger UI.
- Displays the documentation.
- Shows errors when processing fails.
- Supports pressing Enter to generate documentation.

### Step 10: Implement Application Styling

Create `public/style.css`.

The stylesheet provides:

- Header styling.
- Application branding.
- URL input styling.
- Button styling.
- Success, error, and loading messages.
- Swagger documentation container.
- Responsive layouts for mobile screens.

## 7. Running the Application

Start the development server:

```bash
npm run dev
```

Alternatively, run the application without Nodemon:

```bash
npm start
```

The terminal should display:

```text
Swagger YAML Viewer running at http://localhost:3000
```

Open the application at:

```text
http://localhost:3000
```

## 8. How to Use the Application

### Step 1: Open the Application

Navigate to:

```text
http://localhost:3000
```

### Step 2: Enter the YAML URL

Enter a publicly accessible OpenAPI YAML or JSON URL:

```text
https://example.com/openapi.yaml
```

### Step 3: Generate Swagger

Click **Generate Swagger**.

The application will:

- Fetch the specification.
- Parse the content.
- Validate the document.
- Generate Swagger UI.

### Step 4: Explore API Documentation

After successful processing, users can:

- Expand and collapse API endpoints.
- View supported HTTP methods.
- Inspect request parameters.
- Explore request and response schemas.
- Review API response codes.
- Configure supported authentication mechanisms.
- Execute API requests using **Try it out**.

## 9. Backend API Documentation

### `POST /api/openapi`

Fetches and processes an OpenAPI specification from a supplied URL.

#### Request Headers

```http
Content-Type: application/json
```

#### Request Body

```json
{
  "url": "https://example.com/openapi.yaml"
}
```

#### Successful Response

HTTP status:

```text
200 OK
```

Response:

```json
{
  "success": true,
  "specification": {
    "openapi": "3.0.3",
    "info": {
      "title": "Sample API",
      "version": "1.0.0"
    },
    "paths": {}
  }
}
```

#### Error Response

HTTP status:

```text
400 Bad Request
```

Response:

```json
{
  "error": "Invalid YAML or JSON syntax."
}
```

Other possible errors include:

- Invalid URL.
- Unsupported protocol.
- Unable to resolve hostname.
- Unable to fetch URL.
- Request timed out.
- Unsupported response content type.
- Specification exceeds the size limit.
- Unsupported OpenAPI version.
- Missing required OpenAPI fields.

## 10. Error Handling

| Scenario | Expected Behavior |
| --- | --- |
| Empty URL | Displays a validation message. |
| Invalid URL | Displays an invalid URL error. |
| Inaccessible URL | Displays a fetch error. |
| Invalid YAML | Displays a parsing error. |
| Invalid JSON | Displays a parsing error. |
| Unsupported specification version | Displays a version error. |
| Missing OpenAPI fields | Displays a validation error. |
| Request timeout | Displays a timeout error. |
| Oversized specification | Rejects the specification. |
| Private or reserved IP address | Rejects the request. |

## 11. Security Considerations

Because users can enter arbitrary URLs, URL fetching introduces security risks.

The initial implementation includes the following protections:

- Only HTTP and HTTPS URLs are accepted.
- Private and reserved IP addresses are rejected.
- Response size is limited to 2 MB.
- Requests have a 15-second timeout.
- Redirects are disabled.
- YAML parsing uses `JSON_SCHEMA` to avoid unsafe YAML-specific types.
- Only supported OpenAPI versions are accepted.

### Additional Production Recommendations

Before deploying this application publicly:

- Implement DNS rebinding protection and outbound network restrictions.
- Apply rate limiting to the specification-fetching endpoint.
- Add authentication and authorization if access is restricted.
- Add request and response logging.
- Implement stronger OpenAPI schema validation.
- Safely handle external `$ref` references.
- Limit concurrent URL fetches.
- Configure Content Security Policy and appropriate browser security headers.

> **Important:** Initial IP validation is not a complete SSRF defense because DNS can change between validation and the actual HTTP request. Production deployments should enforce network-level restrictions as well.

## 12. Current Limitations

| Feature | Current Status |
| --- | --- |
| Import YAML using URL | Implemented |
| Import YML using URL | Implemented |
| Import JSON using URL | Implemented |
| OpenAPI 3.x | Implemented |
| Swagger 2.0 | Implemented |
| Swagger UI rendering | Implemented |
| Interactive API testing | Implemented through Swagger UI |
| URL history | Not implemented |
| YAML editor | Not implemented |
| Live preview | Not implemented |
| Multiple specification management | Not implemented |
| External `$ref` resolution | Not implemented |
| Download specification | Not implemented |
| User authentication | Not implemented |

## 13. Future Enhancements

### 1. Live YAML Editor

Introduce a YAML editor where users can paste or edit OpenAPI specifications directly.

Potential libraries:

- Monaco Editor
- CodeMirror

### 2. Split-Screen Interface

Display the YAML editor and Swagger documentation side by side.

```text
+----------------------+-------------------------+
|                      |                         |
|    YAML EDITOR       |    SWAGGER UI           |
|                      |                         |
|    openapi: 3.0.3    |    GET /users           |
|    info:             |    POST /users          |
|      title: API      |    GET /users/{id}      |
|                      |                         |
|                      |    Try it out           |
|                      |                         |
+----------------------+-------------------------+
```

### 3. Live Documentation Updates

Automatically refresh Swagger UI whenever the YAML specification changes.

### 4. Specification History

Store previously loaded API specifications so users can reopen them easily.

### 5. Download Specification

Provide the ability to download the processed OpenAPI document.

### 6. External Reference Support

Implement secure support for external `$ref` references.

### 7. Multiple API Documentation

Allow users to load and switch between multiple API specifications.

### 8. Authentication Management

Add an interface for configuring supported API authentication credentials.

## 14. Troubleshooting

### Issue 1: Port Already in Use

If port `3000` is already occupied, change the port using an environment variable.

macOS or Linux:

```bash
PORT=4000 npm run dev
```

Windows PowerShell:

```powershell
$env:PORT=4000
npm run dev
```

### Issue 2: Unable to Fetch YAML URL

Possible causes:

- The URL is inaccessible.
- The remote server blocks requests.
- The remote server returns an unsupported content type.
- The URL has an invalid certificate.
- The URL resolves to a private or reserved IP address.

Verify that the URL is publicly accessible and returns the expected specification.

### Issue 3: Swagger UI Is Not Loading

Verify that the Swagger UI assets are accessible:

```text
http://localhost:3000/swagger-ui/swagger-ui.css
```

Also verify that `swagger-ui-bundle.js` is loaded before `app.js` in `index.html`.

### Issue 4: Invalid OpenAPI Specification

Verify that the document contains the required fields:

```yaml
openapi: 3.0.3

info:
  title: Sample API
  version: 1.0.0

paths:
  /users:
    get:
      summary: Get all users
      responses:
        "200":
          description: Successful response
```

## 15. Useful Commands

| Command | Description |
| --- | --- |
| `npm install` | Install project dependencies. |
| `npm run dev` | Start the development server with Nodemon. |
| `npm start` | Start the production-style Node.js server. |
| `node server.js` | Start the server directly. |
| `npm list --depth=0` | Display installed top-level dependencies. |

## 16. Conclusion

Swagger YAML Viewer provides a lightweight solution for converting publicly accessible OpenAPI YAML and JSON specifications into interactive Swagger documentation.

By combining Node.js, Express.js, JavaScript, js-yaml, and Swagger UI, the application offers a straightforward way to generate and explore API documentation.

The modular architecture makes it easy to extend the application with features such as live YAML editing, split-screen documentation, specification history, and multiple API management.

The project can serve as a foundation for building a more comprehensive Swagger Editor-style application.

## 17. License

This project is intended for learning, development, and customization.

Swagger UI is distributed under its own open-source license. Review the applicable license terms before redistributing or deploying the application.

For more information:

- [Swagger UI](https://github.com/swagger-api/swagger-ui)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [Express.js](https://expressjs.com/)
- [Node.js](https://nodejs.org/)
- [js-yaml](https://github.com/nodeca/js-yaml)

### Project Summary

- **Project name:** Swagger YAML Viewer
- **Backend:** Node.js + Express.js
- **Frontend:** HTML + CSS + JavaScript
- **Documentation renderer:** Swagger UI
- **Primary objective:** Convert YAML and JSON OpenAPI specification URLs into interactive Swagger API documentation.
