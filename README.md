# Devly landing page

A responsive landing page for a made-up tech services company, built with Angular and Tailwind CSS. It is a front-end practice project and pairs with a small .NET API, [Devly.API](https://github.com/amjad-m0/devly.api). The company, its stats, testimonials and client logos are all placeholders.

| Desktop | Phone |
|---|---|
| ![Hero](screenshots/hero.png) | <img src="screenshots/mobile.png" alt="Phone view" width="260"> |

![Full page](screenshots/full.png)

## Features

- Sections: hero, about, capabilities, testimonials, contact form, client logos, footer
- Navigation with scroll tracking (the current section is highlighted)
- Light and dark mode toggle
- Contact form with validation, posting to the .NET API
- Testimonials loaded from the API, with built-in sample quotes when the API is not running
- Responsive layout with Tailwind CSS

## Tech stack

Angular 19 (standalone components, server-side rendering with prerendered routes), TypeScript, Tailwind CSS 3, RxJS.

## Run it

```bash
git clone https://github.com/amjad-m0/devly-landing.git
cd devly-landing
npm install
npm start
```

Open http://localhost:4200. To use the real API as well, start [Devly.API](https://github.com/amjad-m0/devly.api) on http://localhost:5000 (the URLs are set in `src/services/testimonial.service.ts` and `src/components/contact/contact.component.ts`).

## Notes

- Without the API running, the contact form shows an error message when you submit it.
- The `*.spec.ts` files are Angular's generated stubs. There are no real tests yet.
