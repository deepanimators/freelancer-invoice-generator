# Freelancer Invoice Generator

A React application for generating professional invoices for freelancers.

## Features

- Create professional invoices with your business information
- Add client details and billing address
- Add multiple line items with descriptions, quantities, and rates
- Real-time invoice preview
- Print-ready invoice output
- Add notes and payment terms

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

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/deepanimators/freelancer-invoice-generator.git
cd freelancer-invoice-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm run eject` - Ejects from Create React App

## Usage

1. Fill in your freelancer information (name, email, address)
2. Enter client details
3. Add invoice number and dates
4. Add line items for your services
5. Add any additional notes
6. Click "Print Invoice" to print or save as PDF

## License

MIT