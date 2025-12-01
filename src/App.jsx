import React, { useState } from 'react';
import InvoiceForm from './InvoiceForm';
import InvoicePreview from './InvoicePreview';

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '10px',
  },
  subtitle: {
    color: '#7f8c8d',
    fontSize: '1rem',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
  },
};

function App() {
  const [invoiceData, setInvoiceData] = useState({
    freelancerName: '',
    freelancerEmail: '',
    freelancerAddress: '',
    clientName: '',
    clientEmail: '',
    clientAddress: '',
    invoiceNumber: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    items: [{ description: '', quantity: 1, rate: 0 }],
    notes: '',
  });

  const handleFormChange = (newData) => {
    setInvoiceData(newData);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Freelancer Invoice Generator</h1>
        <p style={styles.subtitle}>Create professional invoices for your clients</p>
      </header>
      <main style={styles.content}>
        <InvoiceForm data={invoiceData} onChange={handleFormChange} />
        <InvoicePreview data={invoiceData} />
      </main>
    </div>
  );
}

export default App;
