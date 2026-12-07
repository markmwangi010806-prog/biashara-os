
# BiasharaOS

BiasharaOS is a business management application designed to help small and growing businesses manage their daily operations.

The project is being developed as a modular web application, starting with inventory management and a business dashboard.

## Current Features

- Business dashboard with summary statistics
- Inventory product listing
- Add and delete products
- Product search
- Unique SKU validation
- Stock quantity tracking
- Low-stock indicators
- Responsive navigation

## Technology Stack

- React
- Vite
- React Router
- Tailwind CSS
- Recharts
- Lucide React
- Vitest
- React Testing Library
- ESLint

## Requirements

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd biashara-os/frontend
```

Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Testing

Run the automated tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Code Quality

Run ESLint:

```bash
npm run lint
```

## Production Build

Create a production build:

```bash
npm run build
```

The generated production files are placed in the `dist/` directory.

## Current Project Status

The frontend currently includes a dashboard and an inventory module using illustrative sample data.

Inventory changes are currently held in application state and are not yet saved to a backend or database.

Backend integration, persistent storage, authentication, and additional business modules are planned development work.

## Testing Coverage

The inventory module currently has automated tests for:

- Displaying existing products
- Adding products
- Searching products
- Deleting products
- Rejecting duplicate SKUs

## License

No license has been assigned yet. All rights are reserved by the project owner unless a license is added.
