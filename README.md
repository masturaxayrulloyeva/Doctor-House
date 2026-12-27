# Pulsera (Doctor-House)

Uzbek healthcare and education platform. This repository currently has two frontends:

- `index.html` — preserved single-file demo. Do not remove it.
- `apps/web` — Vue 3 application (TypeScript, Vite, Tailwind CSS, Vue Router, Pinia).

The Vue app ports the existing Natural quiz, herbal blend builder, and sample doctor directory. Doctor records are fictional demo data. Booking, a patient dashboard, and the ASP.NET backend are not part of this step.

## Run the Vue app

```bash
cd apps/web
npm install
npm run dev
```

Production check:

```bash
cd apps/web
npm run build
```

## Open the preserved demo

Open `index.html` directly in a browser. It is independent of the Vite dev server.

## Layout

```text
Doctor-House/
├── index.html
├── apps/web/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── modules/
│   │   │   ├── home/
│   │   │   ├── natural/
│   │   │   └── doctor/
│   │   ├── router/
│   │   ├── stores/
│   │   ├── types/
│   │   ├── services/
│   │   ├── App.vue
│   │   └── main.ts
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

User-facing copy is Uzbek. Code and this document are English.
