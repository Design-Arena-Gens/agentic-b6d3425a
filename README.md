# Article Studio

A marketing-ready landing page built with Next.js that showcases a boutique editorial studio focused on crafting high-impact articles for growth teams. The site highlights services, process, testimonials, FAQs, and a call-to-action for prospective clients.

## Tech Stack
- Next.js 14 (App Router, TypeScript)
- React
- CSS Modules with handcrafted gradients and responsive layouts

## Running Locally
```bash
npm install
npm run dev
```
Visit `http://localhost:3000` to view the site.

## Production Build
```bash
npm run build
npm run start
```

## Deploying to Vercel
The project is ready for Vercel. From the project root run:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-b6d3425a
```

## Folder Structure
- `src/app` – Next.js App Router entry point and page layout
- `src/app/page.tsx` – Landing page implementation with section data
- `src/app/page.module.css` – Section-specific styling
- `src/app/globals.css` – Global theme variables, typography, and background
- `public/` – Static assets placeholder (not customized yet)
- `docs/` – Original project README retained for reference

## Customizing
- Update copy and service offerings in `src/app/page.tsx`
- Adjust the design system in `src/app/page.module.css` and `src/app/globals.css`
- Replace contact email in the CTA with your preferred address

## License
MIT
