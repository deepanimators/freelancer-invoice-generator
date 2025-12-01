import React, { useState } from 'react';
import InvoiceForm from './InvoiceForm';
import InvoicePreview from './InvoicePreview';

const appStyles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
  },
  content: {
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap',
  },
  formSection: {
    flex: '1',
    minWidth: '400px',
  },
  previewSection: {
    flex: '1',
    minWidth: '400px',
  },
};

function App() {
  const [invoiceData, setInvoiceData] = useState({
    freelancerName: '',
    freelancerEmail: '',
    clientName: '',
    clientEmail: '',
    invoiceNumber: '',
    invoiceDate: '',
    dueDate: '',
    items: [{ description: '', quantity: 1, rate: 0 }],
    notes: '',
  });

  const handleDataChange = (newData) => {
    setInvoiceData(newData);
  };

  return (
    <div style={appStyles.container}>
      <h1 style={appStyles.header}>Freelancer Invoice Generator</h1>
      <div style={appStyles.content}>
        <div style={appStyles.formSection}>
          <InvoiceForm data={invoiceData} onDataChange={handleDataChange} />
        </div>
        <div style={appStyles.previewSection}>
          <InvoicePreview data={invoiceData} />
        </div>
      </div>
    </div>
  );
}

export default App;
