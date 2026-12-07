# CODEX DEVELOPMENT INSTRUCTIONS

Build a complete, professional, responsive Social Media Post Creator web application based on the specification above.

## Development Rules

1. Use React.js with Vite.
2. Use JavaScript (ES6+).
3. Use CSS3 for all styling.
4. Use Lucide React for icons.
5. Do not create a separate backend server.
6. Use the provided n8n webhook directly from the React frontend.
7. Keep API logic inside `src/services/webhookService.js`.
8. Use reusable React components.
9. Write clean, readable, production-quality code.
10. Do not use mock API responses or fake publishing functionality.

## Core Functionality

Create one URL input field with the exact placeholder:

"Provide the URL here…"

Create one primary button:

"Create Post"

On submission:

- Validate the URL.
- Prevent empty submissions.
- Prevent invalid URLs.
- Disable the button while processing.
- Send a POST request to the provided n8n webhook.
- Send JSON body containing the `text` property.
- Parse the JSON response.
- Verify the returned `urn`.
- Display success only after a valid response.
- Display a friendly error message if anything fails.
- Preserve the input after failure.
- Clear the input after success.

Webhook URL:

https://workflow.ccbp.in/webhook-test/918851e2-46a6-4996-bafb-cfa01ee0ea72

Request format:

{
  "text": "USER_ENTERED_URL"
}

Expected response:

{
  "urn": "urn:li:share:73866755337"
}

## Loading Behavior

Show three animated pulsing dots and the message:

"Creating your post..."

Keep the loading state visible for at least 2 seconds, even if the API responds earlier. Continue showing it if the API takes longer.

Use asynchronous JavaScript and CSS animations. Never block the main thread.

## Design Requirements

- Minimal SaaS-style design.
- Soft lavender, pastel purple, and white color palette.
- Rounded input and button.
- Subtle shadows.
- Smooth hover transitions.
- Modern typography.
- Clean spacing.
- Professional responsive layout.
- Centered main content.
- Excellent mobile experience.

## Required Components

- Header.jsx
- URLInput.jsx
- CreatePostButton.jsx
- LoadingAnimation.jsx
- StatusMessage.jsx

Keep webhook logic in:

`src/services/webhookService.js`

## Quality Requirements

- Handle HTTP errors.
- Handle network errors.
- Handle invalid JSON.
- Handle missing URN.
- Prevent duplicate requests.
- Add accessible labels.
- Support Enter key submission.
- Do not expose internal error details to users.
- Check CORS-related configuration in the README.
- Document the testing and production webhook distinction.

## Final Instructions

Create all project files, install necessary dependencies, and ensure the project runs successfully.

Run the development server and resolve all compilation errors.

Verify the actual webhook integration where possible. Do not claim publishing succeeded unless the webhook returns a valid URN.

Provide a complete README explaining installation, environment configuration, development, and production build commands.

Do not stop after generating a static UI. Implement the complete working frontend and API integration.