# Website

This website is built using [Docusaurus](https://docusaurus.io/) integrate with [tailwindcss v.4](https://tailwindcss.com/) and [shadcn\/ui](https://ui.shadcn.com/)

## What's included in this template:

### 📁 Complete Docusaurus + Tailwind CSS v4 + shadcn/ui Setup<br/>
  ✅ Tailwind CSS v4 with proper configuration<br/>
  ✅ shadcn/ui components and utilities<br/>
  ✅ PostCSS configuration for v4<br/>
  ✅ Custom CSS with theme variables<br/>
  ✅ Demo page showcasing the integration<br/>
  ✅ All dependencies installed and working<br/>
### 🚀 Ready to use:<br/>
  1. Navigate to the new directory<br/>
  2. Run bun install (if needed)<br/>
  3. Run bun run start to start development<br/>
  4. Visit /demo to see the components in action<br/>
### 📦 Key Files Copied:<br/>
  `postcss.config.js` - PostCSS configuration for Tailwind v4<br/>
  `src/css/custom.css` - Tailwind v4 setup with shadcn/ui variables<br/>
  `src/lib/utils.ts` - Utility functions for shadcn/ui<br/>
  `src/components/ui/button.tsx` - shadcn/ui Button component<br/>
  `src/pages/demo.tsx` - Demo page showcasing the integration<br/>
  All other Docusaurus files and configurations<br/>


### Installation

```bash
bun install
```

### Local Development

```bash
bun run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```bash
bun run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```bash
USE_SSH=true bun run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitLab username> bun run deploy
```

If you are using GitLab pages for hosting, this command is a convenient way to build the website and push to the `gl-pages` branch.
