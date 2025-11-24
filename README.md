# Revalidation Interface - Manual ISR Trigger

Next.js 16 App Router web UI for triggering on-demand ISR revalidation on remote Next.js applications. No command line needed - just fill a form and click.

## Quick Start

```bash
npm install
cp .env.local.example .env.local  # Optional
npm run dev
```

Open the app in your browser and fill in the form.

## What It Does

Provides a simple web interface to send revalidation requests to any Next.js app with a `/api/revalidate` endpoint. Enter the path, endpoint URL, and secret token - click submit.

## Environment Variables

Optional in `.env.local`:
```
NEXT_PUBLIC_DEFAULT_ENDPOINT=https://your-pages-router-app.vercel.app/api/revalidate
```

This sets a default endpoint URL (can be overridden in the UI).

## Usage

1. **Path**: Route to revalidate (e.g., `/demo-page-1`, `/products/123`)
2. **Endpoint**: Full API URL (e.g., `https://your-app.vercel.app/api/revalidate`)
3. **Secret**: Token from target app's `REVALIDATE_SECRET` env var
4. Click "Revalidate Page"
5. Refresh the target page to see changes

## Testing Locally

If testing with a local Pages Router App on port 3001:

```
Path: /demo-page-1
Endpoint: http://localhost:3001/api/revalidate
Secret: [your-secret-from-pages-router-app/.env.local]
```

Reference implementation: [Pages Router App](https://github.com/your-org/pages-router-app)

## Security

⚠️ **Important**: This app sends the secret token from the browser (client-side).

**For Production**: Enable **Vercel Deployment Protection** to restrict access. Only users with the protection password can access the interface.

**For Production-Grade Apps**: This app is a demo. If this was to be used in a prod environment, for enhanced security, move the secret token to server-side by creating an API route that stores the secret in environment variables and proxies requests to the target endpoint. This prevents the secret from being exposed in the browser and provides better security posture.

## Deploy to Vercel

1. Push to GitHub
2. Import to Vercel
3. **Enable Deployment Protection** (Settings → Deployment Protection)
4. Optional: Set `NEXT_PUBLIC_DEFAULT_ENDPOINT=https://your-target-app.vercel.app/api/revalidate`
5. Deploy

Share the deployment URL + protection password with content editors.

## Use Cases

**Local Development** (if target app runs locally):
```
Endpoint: http://localhost:3000/api/revalidate
```

**Production**:
```
Endpoint: https://production-app.vercel.app/api/revalidate
```

Change the endpoint to target different environments without code changes.

## Real-World Scenarios

This interface is useful when:
- You need a simple alternative to CMS PowerShell scripts
- Content editors want self-service revalidation
- You don't want to integrate deeply with your CMS
- You need to test revalidation during development

For automated revalidation, integrate your CMS directly with the target app's `/api/revalidate` endpoint using webhooks or scripts.

## Target App Requirements

The target Next.js app must have:
- An `/api/revalidate` POST endpoint
- Secret token validation
- CORS headers for cross-origin requests (if testing locally)

## Troubleshooting

**CORS errors**: Target API needs CORS headers. Shouldn't occur in production (same-origin or CORS configured).

**"Invalid secret"**: Token doesn't match target app's `REVALIDATE_SECRET`. Check for typos.

**Network error**: Verify endpoint URL is correct and target app is running.

**No changes visible**: Hard refresh the target page (Cmd/Ctrl + Shift + R) after successful revalidation.
