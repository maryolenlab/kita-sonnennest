# Kita SonnenNest

A responsive, German-language website concept for a fictional kindergarten in Nuremberg, Germany.

Kita SonnenNest is a multi-page portfolio project designed to demonstrate a welcoming, modern, and family-friendly digital experience. The website presents the kindergarten's concept, educational approach, facilities, daily activities, and example enrollment process.

The project includes nine pages, responsive layouts, interactive elements, and demonstration contact forms.

## My Role & AI-Assisted Development

I developed the project concept and guided its creative and technical direction, from the initial idea to the finished website.

My responsibilities included:

- Defining the website concept, visual style, color direction, and page structure.
- Establishing requirements for responsive layouts, navigation, usability, and interactive elements.
- Providing design and functional specifications for the development process.
- Creating development tasks and guiding implementation using AI coding tools.
- Reviewing the generated interfaces, evaluating design consistency, and requesting improvements.
- Testing the website across desktop, tablet, and mobile screen sizes.
- Refining the user experience, visual details, and functionality through iterative feedback.

The website was implemented with AI assistance using Next.js, React, TypeScript, and Tailwind CSS.

My contribution focused on creative direction, defining requirements, coordinating implementation, testing, and quality control.

## Key Features

- Nine interconnected pages with German-language content.
- Responsive layouts for desktop, tablet, and mobile devices.
- Modern, friendly visual design with soft colors and playful elements.
- Interactive navigation with a mobile menu.
- Kindergarten information, educational philosophy, and daily schedule.
- Photo-based presentation of rooms and activities.
- Animated sections and interface transitions.
- Enrollment and contact demonstration forms.
- Input validation and helpful German-language placeholders.
- Local form confirmation without transmitting or storing information.
- Example testimonials and legal information pages.

## Technologies

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- HTML5 and CSS3
- Git and GitHub
- GitHub Actions
- GitHub Pages with static export

## Project Structure

The project uses reusable React components and organized source files.

- `app/` — Pages, layouts, and global styles.
- `components/` — Reusable interface components.
- `data/` — Structured content for different website sections.
- `public/` — Images and static assets.
- `next.config.mjs` — Next.js configuration for static deployment.
- `.github/workflows/` — Automated build and deployment workflow.

## Local Development

Requires Node.js 22 and npm.

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the website locally:

`http://localhost:3000/kita-sonnennest/`

Run project checks:

```bash
npm run lint
npm run typecheck
npm run build
```

The production build generates a static website in the `out/` directory.

## Live Demo & Deployment

The project is configured for deployment to GitHub Pages using a GitHub Actions workflow and Next.js static export.

**Live website (after deployment):**

https://maryolenlab.github.io/kita-sonnennest/

The deployment uses the repository-specific base path `/kita-sonnennest`.

## Testing

The portfolio version was checked for:

- Successful production build.
- TypeScript and ESLint validation.
- Navigation and internal page links.
- Image loading and responsive layouts.
- Desktop, tablet, and mobile presentation.
- Mobile navigation behavior.
- Demonstration form validation and confirmation states.

These checks do not constitute a complete accessibility, cross-browser, or production-readiness audit.

## Demo Limitations

Kita SonnenNest is a fictional kindergarten created for portfolio purposes. It does not represent a real childcare provider.

All kindergarten details, availability information, contact details, and testimonials are illustrative.

The contact and enrollment forms demonstrate frontend functionality only. They validate input locally, display a confirmation, and clear the fields. No information is transmitted to a server or stored.

Please use sample values when testing the forms.

Legal information pages are demonstration content and are not intended for use by a real organization.

Images are credited in the [photo sources](public/images/sources.md).

## Repository

[github.com/maryolenlab/kita-sonnennest](https://github.com/maryolenlab/kita-sonnennest)