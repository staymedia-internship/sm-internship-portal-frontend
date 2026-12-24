# StayMedia Internship Management Portal

Frontend repository for the StayMedia Internship Management Portal.

This project provides the frontend foundation for managing internship
activities through a responsive, modular and maintainable web application.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | User interface development |
| JavaScript | Application logic |
| Vite | Development and build tooling |
| Tailwind CSS | Styling and responsive design |
| shadcn/ui | Reusable UI components |
| Base UI | Accessible component behaviour |
| React Router | Application navigation |
| Lucide React | Icons |
| Git and GitHub | Version control and collaboration |

## Prerequisites

Ensure the following are installed:

- Node.js 24 LTS recommended
- npm
- Git
- Visual Studio Code or another code editor

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/staymedia-internship/sm-internship-portal-frontend.git
```

### 2. Navigate into the project

```bash
cd sm-internship-portal-frontend
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Configure environment variables

Copy `.env.example` into a new file named `.env.local`.

Add the API base URL when provided by the backend team.

```env
VITE_API_BASE_URL=
```

Never store passwords or private credentials in frontend environment variables.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Project Structure

```text
src/
├── assets/
│   ├── fonts/
│   ├── icons/
│   └── images/
├── components/
│   ├── layout/
│   ├── shared/
│   └── ui/
├── constants/
├── context/
├── features/
├── hooks/
├── layouts/
├── lib/
├── pages/
├── routes/
├── services/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

## Folder Responsibilities

| Directory | Description |
|-----------|-------------|
| assets | Images, icons and fonts |
| components/ui | Shadcn UI components |
| components/shared | Reusable application components |
| components/layout | Navbar, sidebar and structural components |
| constants | Application constants and fixed values |
| context | Shared React context providers |
| features | Feature-specific functionality |
| hooks | Reusable custom React hooks |
| layouts | Complete page layouts |
| lib | Library configurations and integrations |
| pages | Application pages |
| routes | Routing and navigation configuration |
| services | Backend API communication |
| utils | General-purpose helper functions |

Empty folders contain `.gitkeep` files to preserve the project
structure in Git. Remove them when adding actual files.

## Import Aliases

The project uses the @ alias to reference the src directory.

Example:

```jsx
import { Button } from "@/components/ui/button";
import HomePage from "@/pages/HomePage";
```

## Adding Shadcn Components

Check the existing UI components before installing new ones.

To add a component, run:

```bash
npx shadcn@latest add dialog
```

Generated components are stored in:

```text
src/components/ui/
```

Maintain the existing Base UI, Nova and JavaScript configuration.

Review generated changes before committing.

## Naming Conventions

| Item | Convention | Example |
|------|------------|---------|
| React components | PascalCase | UserProfile.jsx |
| Pages | PascalCase | DashboardPage.jsx |
| Functions | camelCase | getUserProfile |
| Variables | camelCase | currentUser |
| Custom hooks | camelCase | useAuth.js |
| Constants | UPPER_SNAKE_CASE | API_BASE_URL |
| Feature folders | kebab-case | task-management |

Preserve the naming conventions of generated shadcn components.

## Recommended Git Workflow

### 1. Update your local main branch

```bash
git switch main
git pull origin main
```

### 2. Create a working branch

```bash
git switch -c feature/login-page
```

### 3. Make and review your changes

```bash
git status
git add src/pages/LoginPage.jsx
git diff --cached
```

### 4. Commit your changes

```bash
git commit -m "feat: implement login page"
```

### 5. Push your branch

```bash
git push -u origin feature/login-page
```

### 6. Create a pull request

Open a pull request on GitHub for review before merging into main.

## Branch Naming Conventions

- feature/login-page
- feature/dashboard
- fix/navbar-alignment
- refactor/authentication
- docs/update-readme

## Commit Message Conventions

- feat: introduce new functionality
- fix: resolve a bug
- docs: update documentation
- style: update formatting
- refactor: improve existing code structure
- chore: maintain project configuration
- test: add or update tests

## Available Scripts

| Command | Description |
|---------|-------------|
| npm run dev | Start development server |
| npm run build | Generate production build |
| npm run preview | Preview production build |
| npm run lint | Check code quality |

## Development Guidelines

- Build reusable and maintainable components.
- Follow the existing folder structure.
- Use responsive design principles.
- Maintain accessibility with semantic HTML.
- Reuse existing components where possible.
- Keep API communication separate from presentation logic.
- Avoid committing environment files containing local configuration.
- Check for lint and build errors before opening a pull request.
- Coordinate shared configuration changes with the team.
- Use feature branches for development.

## Current Project Status

The frontend development environment and initial folder structure
have been established.

Application features will be implemented according to the approved
project requirements and interface designs.

## Development Team

StayMedia Internship Frontend Development Team.