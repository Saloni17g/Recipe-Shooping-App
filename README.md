# Recipe Book & Shopping List

A feature-rich single-page application built with **Angular 11**. The project demonstrates modular Angular architecture, lazy-loaded feature modules, authentication, reactive state management with NgRx, and server-side rendering with Angular Universal.

## Features

- **Recipe management** – browse recipe entries, view recipe details, and use the recipe create/edit screens.
- **Shopping list** – manage ingredients and items in a dedicated shopping-list feature.
- **Authentication** – authentication screens and supporting auth service, route guard, and HTTP interceptor.
- **Route protection** – recipe routes are protected with an authentication guard.
- **State management** – NgRx Store and Effects are used for application, authentication, and recipe state.
- **Lazy loading** – recipe, shopping-list, and authentication feature modules are loaded through the Angular Router.
- **Route data resolution** – recipe details are resolved before the detail route is activated.
- **Server-side rendering** – Angular Universal / Express SSR configuration is included.
- **Responsive UI foundation** – Bootstrap 3 styles are included.

> This repository is an Angular learning/project application. The README describes the architecture and capabilities represented in the source; it does not imply production readiness.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend framework | Angular 11.2 |
| Language | TypeScript 4.1 |
| Reactive programming | RxJS 6 |
| State management | NgRx Store, Effects, Store DevTools |
| UI styling | Bootstrap 3, CSS |
| Authentication integration | Firebase-based configuration |
| Routing | Angular Router, lazy loading, route guards, resolvers |
| Server-side rendering | Angular Universal, Express |
| Unit testing | Jasmine, Karma |
| End-to-end testing setup | Protractor |
| Build tooling | Angular CLI, Node.js, npm |

## Application Structure

```text
src/
└── app/
    ├── auth/             # Authentication, guard, interceptor, auth state/effects
    ├── header/           # Main application header
    ├── recipes/          # Recipe list, detail, create/edit, resolver and state
    ├── shopping-list/    # Shopping-list feature
    ├── shared/           # Shared components and modules
    ├── store/            # Root NgRx application state
    ├── app-routing.module.ts
    ├── app.module.ts
    └── core.module.ts
server/                   # Angular Universal server configuration
e2e/                      # Protractor end-to-end test setup
```

## Prerequisites

Install the following before running the application:

- Node.js and npm (use versions compatible with Angular CLI 11)
- Angular CLI 11.2.5

Install the Angular CLI globally if it is not already installed:

```bash
npm install -g @angular/cli@11.2.5
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/Saloni17g/Angular-Project.git
   cd Angular-Project
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open [http://localhost:4200](http://localhost:4200) in your browser.

The development server watches source files and reloads the application when changes are detected.

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start the Angular development server |
| `npm run build` | Build the browser application |
| `npm test` | Run unit tests with Karma and Jasmine |
| `npm run lint` | Run the configured TSLint checks |
| `npm run e2e` | Run the Protractor end-to-end test target |
| `npm run dev:ssr` | Start the Angular Universal SSR development server |
| `npm run build:ssr` | Build the server-side rendering bundles |
| `npm run serve:ssr` | Serve the generated SSR application |
| `npm run prerender` | Run the configured prerender target |

## Routing Overview

| Route | Purpose |
|---|---|
| `/recipes` | Recipe feature (default route) |
| `/recipes/new` | Create a recipe |
| `/recipes/:id` | View recipe details |
| `/recipes/:id/edit` | Edit a recipe |
| `/shopping-list` | Shopping-list feature |
| `/auth` | Authentication feature |

Recipe routes are configured with an authentication guard. Recipe detail and edit routes use a resolver to load route data.

## State Management

The application uses NgRx:

- **Store** maintains shared application state.
- **Actions and reducers** describe and process state changes.
- **Effects** handle side effects for authentication and recipe workflows.
- **Store DevTools** are configured to support development-time state inspection.

## Server-Side Rendering

Angular Universal is configured with an Express server. The project includes browser and server build targets, an SSR development target, and a prerender target.

For local SSR development:

```bash
npm run dev:ssr
```

For a production SSR build:

```bash
npm run build:ssr
npm run serve:ssr
```

## Testing

Run unit tests:

```bash
npm test
```

Run the configured end-to-end test target:

```bash
npm run e2e
```

The repository includes Jasmine/Karma unit-test configuration and a Protractor e2e setup. Check compatibility with your local Node.js/browser environment when running these legacy test tools.

## Notes

- This project uses an older Angular toolchain (Angular 11). It may require a compatible Node.js version; consult the [Angular version compatibility guide](https://angular.dev/reference/versions).
- Firebase configuration is referenced by the environment files. Use your own Firebase project configuration when setting up a separate deployment, and avoid committing private credentials or service-account files.
- Some scripts and dependencies are from the Angular 11 / Angular Universal generation of the ecosystem and may need updates for newer Node.js versions.

## Further Reading

- [Angular documentation](https://angular.io/docs)
- [Angular CLI documentation](https://angular.io/cli)
- [NgRx documentation](https://ngrx.io/docs)
- [Angular Universal](https://angular.io/guide/universal)

---

Built as an Angular application exploring modular architecture, reactive state management, authentication, and server-side rendering.
