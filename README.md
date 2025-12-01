# Freelancer Invoice Generator

A simple React application for generating professional invoices for freelancers.

## Features

- Create and customize invoices
- Add client and freelancer details
- Add multiple line items with descriptions, quantities, and rates
- Live preview of the invoice
- Add custom notes to invoices

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

## Project Structure

```
freelancer-invoice-generator/
├─ .kiro/
│  └─ kiro-config.json
├─ public/
│  └─ index.html
├─ src/
│  ├─ App.jsx
│  ├─ InvoiceForm.jsx
│  ├─ InvoicePreview.jsx
│  └─ index.jsx
├─ .gitignore
├─ package.json
└─ README.md
```