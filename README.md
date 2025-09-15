# React UI components


[Visit Hosted Components](https://ui-components-designs.vercel.app/) 

## Folder Structure


### `.storybook`

Contains configuration files for Storybook, a tool for developing UI components in isolation.

- `main.ts`: The main configuration file for Storybook.
- `preview.ts`: Prevew file of Storybook.

### `public`

Holds static assets that are publicly accessible.

- `index.html`: The main HTML file that serves as the entry point for the application.

### `src`

The source directory where all TypeScript and React code resides.

- `assets`: Contains static assets like images and icons.
- `stories`: Holds the UI components, each organized in its own directory.
  - `assests`: Containes images and svg files.
  - `DataTable`: A reusable DataTable component.
    - `DataTable.stories.ts`: Storybook file for DataTable Component.
    - `DataTable.tsx`: Original Datatable Component.
  - `InputField`: A reusable InputField component.
    - `InputField.stories.ts`: Storybook file for InputField Component.
    - `InputField.tsx`: Original InputField Component.
- `App.tsx`: The main application file that renders the components.

### `.gitignore`

Specifies which files and directories are ignored by version control.

### `eslint.config.ts`

Configuration file for ESLint, a tool for identifying and fixing problems in JavaScript and TypeScript code.

### `index.html`

The main HTML file that serves as the entry point for the application.

### `package.json`

Contains metadata about the project and its dependencies.

### `tsconfig.app.json`

TypeScript configuration specific to the application.

### `tsconfig.json`

The base TypeScript configuration file.

### `tsconfig.node.json`

TypeScript configuration for Node.js.

### `vite.config.ts`

Configuration file for Vite, the build tool used in this project.

## Getting Started

To get started with this project locally, follow these steps:

1. Clone the repository:

   ```bash
   git clone https://github.com/praveen-1406/UI-Components.git
   cd UI-Components
   npm install
   npm run storybook


