# Agent Builder Frontend - UX Guardrails

Complete frontend implementation of the Agent Builder with UX guardrails for workflow validation and safety.

## Features

✅ **Node completeness validation** - Ensures all nodes have required data
✅ **Disabled Run Agent states** - Prevents invalid workflow execution  
✅ **Error tooltips and red node borders** - Visual feedback for errors
✅ **Empty-state graph template** - First-time user guidance (Input → Orchestrator → Agent → Tool)
✅ **Real-time validation** - Instant feedback on changes
✅ **Type-safe** - Full TypeScript support

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Node/
│   │   │   ├── Node.tsx
│   │   │   ├── Node.css
│   │   │   ├── NodeErrorTooltip.tsx
│   │   │   └── NodeErrorTooltip.css
│   │   ├── RunAgentButton.tsx
│   │   └── RunAgentButton.css
│   ├── pages/
│   │   ├── Editor.tsx
│   │   └── Editor.css
│   ├── validation/
│   │   ├── validateWorkflow.ts
│   │   └── validationTypes.ts
│   ├── state/
│   │   └── workflowStore.ts
│   ├── types/
│   │   └── workflow.ts
│   ├── templates/
│   │   └── defaultWorkflow.ts
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── Dockerfile
```

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

Starts development server at `http://localhost:3000`

## Building

```bash
npm run build
```

Creates optimized production build in `dist/` directory.

## Preview

```bash
npm run preview
```

Preview production build locally.

## Deployment Options

### 1️⃣ **Vercel** (Recommended - Easiest)

```bash
# Install Vercel CLI
npm install -g vercel

# Login and deploy
vercel

# Set environment variables in Vercel dashboard
# VITE_API_BASE_URL=https://your-api.com
```

**Advantages:**
- Zero-config deployment
- Automatic deployments on git push
- Global CDN
- Free tier available
- Great for React apps

### 2️⃣ **Netlify**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

Or connect your GitHub repo in Netlify dashboard for automatic deployments.

**Advantages:**
- Simple drag-and-drop deployment
- Built-in form handling
- Great free tier
- GitHub integration

### 3️⃣ **GitHub Pages**

GitHub Actions automatically deploys when you push to `main` branch.

```bash
# Push changes
git add .
git commit -m "Update"
git push origin main

# Check Actions tab in GitHub for deployment status
```

**Advantages:**
- Free hosting
- Automatic CI/CD
- No configuration needed

**Note:** Your site will be at: `https://github-username.github.io/akron-multi-agnet`

### 4️⃣ **Docker** (Self-hosted / Cloud)

```bash
# Build image
docker build -f frontend/Dockerfile -t agent-builder-frontend .

# Run locally
docker run -p 3000:80 agent-builder-frontend

# Access at http://localhost:3000
```

Deploy to cloud services:
- **AWS ECS/EC2**
- **Google Cloud Run**
- **Azure App Service**
- **DigitalOcean**

### 5️⃣ **Docker Compose** (Full Stack)

```bash
# Update backend service in docker-compose.yml (uncomment lines)
# Then run:

docker-compose up -d

# Access at http://localhost:3000
```

## Environment Configuration

### Development (`.env.development`)
```
VITE_API_BASE_URL=http://localhost:5000
```

### Production (`.env.production`)
```
VITE_API_BASE_URL=https://your-api-domain.com
```

## Deployment Checklist

- [ ] Update API endpoint in `.env.production`
- [ ] Run `npm run build` and test with `npm run preview`
- [ ] Commit changes: `git add . && git commit -m "Deploy to [platform]"`
- [ ] Push to repository: `git push origin main`
- [ ] For Vercel/Netlify: Connect GitHub repo and enable auto-deploy
- [ ] For Docker: Build and push to Docker registry
- [ ] Test deployed app in browser
- [ ] Configure custom domain (optional)

## TypeScript & Linting

```bash
# Type check
npm run type-check

# Lint code
npm run lint

# Format code
npm run format
```

## Performance Optimization

- Gzip compression enabled in nginx.conf
- CSS/JS assets cached for 1 year
- Minified production builds
- Source maps disabled in production

## Architecture Overview

### Validation Flow
```
User edits node
    ↓
WorkflowStore.updateNode()
    ↓
validateWorkflow() [5 rules]
    ↓
Return ValidationResult
    ↓
UI updates: red borders, error badges, disabled button
```

### Validation Rules
1. **Missing Instructions** - Agents must have instructions
2. **Tool Without Execute** - Tools must have code
3. **Invalid Schema** - Tools must have valid schemas
4. **Missing Connections** - Non-input nodes must be connected
5. **Graph Structure** - Must have Input and Agent nodes

## Backend Integration

Your backend colleague needs to implement:

```typescript
POST /api/workflows/validate
Request: { workflow: Workflow }
Response: { ValidationResult }

POST /api/workflows/{id}/execute
Request: { workflow: Workflow }
Response: { result: any, logs: string[] }
```

See `src/validation/validateWorkflow.ts` for validation logic structure.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT

## Contact

- Frontend: Yash Khot
- Backend: [Team Member Name]

---

**Need help?** Check deployment logs in your platform's dashboard.
