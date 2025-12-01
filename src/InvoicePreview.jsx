import React from 'react';

const previewStyles = {
  invoice: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    minHeight: '600px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '40px',
    borderBottom: '2px solid #333',
    paddingBottom: '20px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0',
  },
  invoiceInfo: {
    textAlign: 'right',
  },
  infoRow: {
    marginBottom: '5px',
    fontSize: '14px',
    color: '#555',
  },
  infoLabel: {
    fontWeight: 'bold',
  },
  parties: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '40px',
  },
  partySection: {
    width: '45%',
  },
  partyTitle: {
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: '10px',
  },
  partyName: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '5px',
  },
  partyEmail: {
    fontSize: '14px',
    color: '#666',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '30px',
  },
  tableHeader: {
    backgroundColor: '#f5f5f5',
    textAlign: 'left',
    padding: '12px',
    borderBottom: '2px solid #ddd',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
  },
  tableHeaderRight: {
    backgroundColor: '#f5f5f5',
    textAlign: 'right',
    padding: '12px',
    borderBottom: '2px solid #ddd',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
  },
  tableCell: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
    color: '#555',
  },
  tableCellRight: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
    color: '#555',
    textAlign: 'right',
  },
  totals: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '40px',
  },
  totalBox: {
    width: '250px',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
  },
  totalRowFinal: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderTop: '2px solid #333',
    fontSize: '18px',
    fontWeight: 'bold',
    marginTop: '10px',
  },
  notes: {
    marginTop: '40px',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
  },
  notesTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px',
  },
  notesText: {
    fontSize: '14px',
    color: '#666',
    whiteSpace: 'pre-wrap',
  },
};

function InvoicePreview({ data }) {
  const calculateItemTotal = (item) => {
    return item.quantity * item.rate;
  };

  const calculateTotal = () => {
    if (!data.items || data.items.length === 0) {
      return 0;
    }
    return data.items.reduce((sum, item) => sum + calculateItemTotal(item), 0);
  };

  const formatCurrency = (amount) => {
    return `$${amount.toFixed(2)}`;
  };

  return (
    <div style={previewStyles.invoice}>
      <div style={previewStyles.header}>
        <h1 style={previewStyles.title}>INVOICE</h1>
        <div style={previewStyles.invoiceInfo}>
          <div style={previewStyles.infoRow}>
            <span style={previewStyles.infoLabel}>Invoice #: </span>
            {data.invoiceNumber || 'N/A'}
          </div>
          <div style={previewStyles.infoRow}>
            <span style={previewStyles.infoLabel}>Date: </span>
            {data.invoiceDate || 'N/A'}
          </div>
          <div style={previewStyles.infoRow}>
            <span style={previewStyles.infoLabel}>Due: </span>
            {data.dueDate || 'N/A'}
          </div>
        </div>
      </div>

      <div style={previewStyles.parties}>
        <div style={previewStyles.partySection}>
          <div style={previewStyles.partyTitle}>From</div>
          <div style={previewStyles.partyName}>{data.freelancerName || 'Freelancer Name'}</div>
          <div style={previewStyles.partyEmail}>{data.freelancerEmail || 'email@example.com'}</div>
        </div>
        <div style={previewStyles.partySection}>
          <div style={previewStyles.partyTitle}>Bill To</div>
          <div style={previewStyles.partyName}>{data.clientName || 'Client Name'}</div>
          <div style={previewStyles.partyEmail}>{data.clientEmail || 'client@example.com'}</div>
        </div>
      </div>

      <table style={previewStyles.table}>
        <thead>
          <tr>
            <th style={previewStyles.tableHeader}>Description</th>
            <th style={previewStyles.tableHeaderRight}>Qty</th>
            <th style={previewStyles.tableHeaderRight}>Rate</th>
            <th style={previewStyles.tableHeaderRight}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {(data.items || []).map((item, index) => (
            <tr key={index}>
              <td style={previewStyles.tableCell}>{item.description || 'Service'}</td>
              <td style={previewStyles.tableCellRight}>{item.quantity}</td>
              <td style={previewStyles.tableCellRight}>{formatCurrency(item.rate)}</td>
              <td style={previewStyles.tableCellRight}>{formatCurrency(calculateItemTotal(item))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={previewStyles.totals}>
        <div style={previewStyles.totalBox}>
          <div style={previewStyles.totalRowFinal}>
            <span>Total</span>
            <span>{formatCurrency(calculateTotal())}</span>
          </div>
        </div>
      </div>

      {data.notes && (
        <div style={previewStyles.notes}>
          <div style={previewStyles.notesTitle}>Notes</div>
          <div style={previewStyles.notesText}>{data.notes}</div>
        </div>
      )}
    </div>
  );
}

export default InvoicePreview;
