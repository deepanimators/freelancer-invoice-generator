import React from 'react';

const styles = {
  preview: {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    minHeight: '600px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '40px',
    paddingBottom: '20px',
    borderBottom: '3px solid #3498db',
  },
  invoiceTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#3498db',
  },
  invoiceInfo: {
    textAlign: 'right',
  },
  infoLabel: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
  },
  infoValue: {
    fontSize: '1rem',
    fontWeight: '500',
    color: '#2c3e50',
  },
  parties: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginBottom: '40px',
  },
  partySection: {
    padding: '0',
  },
  partyLabel: {
    fontSize: '0.8rem',
    color: '#7f8c8d',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '8px',
  },
  partyName: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '5px',
  },
  partyDetails: {
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: '1.5',
    whiteSpace: 'pre-line',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '30px',
  },
  th: {
    backgroundColor: '#3498db',
    color: '#fff',
    padding: '12px',
    textAlign: 'left',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  thRight: {
    backgroundColor: '#3498db',
    color: '#fff',
    padding: '12px',
    textAlign: 'right',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    fontSize: '0.9rem',
    color: '#555',
  },
  tdRight: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    fontSize: '0.9rem',
    color: '#555',
    textAlign: 'right',
  },
  totals: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '30px',
  },
  totalsBox: {
    width: '250px',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #eee',
  },
  totalLabel: {
    color: '#7f8c8d',
    fontSize: '0.9rem',
  },
  totalValue: {
    fontWeight: '500',
    color: '#2c3e50',
  },
  grandTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderTop: '2px solid #3498db',
    marginTop: '8px',
  },
  grandTotalLabel: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#2c3e50',
  },
  grandTotalValue: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#3498db',
  },
  notes: {
    backgroundColor: '#f9f9f9',
    padding: '15px',
    borderRadius: '4px',
    borderLeft: '4px solid #3498db',
  },
  notesLabel: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '8px',
  },
  notesText: {
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: '1.5',
    whiteSpace: 'pre-line',
  },
  printButton: {
    marginTop: '20px',
    padding: '12px 24px',
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    width: '100%',
  },
};

function InvoicePreview({ data }) {
  const calculateSubtotal = () => {
    return data.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  };

  const subtotal = calculateSubtotal();
  const total = subtotal;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div style={styles.preview}>
        <div style={styles.header}>
          <div>
            <div style={styles.invoiceTitle}>INVOICE</div>
          </div>
          <div style={styles.invoiceInfo}>
            <div style={{ marginBottom: '8px' }}>
              <div style={styles.infoLabel}>Invoice Number</div>
              <div style={styles.infoValue}>{data.invoiceNumber || '-'}</div>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <div style={styles.infoLabel}>Invoice Date</div>
              <div style={styles.infoValue}>{formatDate(data.invoiceDate)}</div>
            </div>
            <div>
              <div style={styles.infoLabel}>Due Date</div>
              <div style={styles.infoValue}>{formatDate(data.dueDate)}</div>
            </div>
          </div>
        </div>

        <div style={styles.parties}>
          <div style={styles.partySection}>
            <div style={styles.partyLabel}>From</div>
            <div style={styles.partyName}>{data.freelancerName || 'Your Name'}</div>
            <div style={styles.partyDetails}>
              {data.freelancerEmail && <div>{data.freelancerEmail}</div>}
              {data.freelancerAddress && <div>{data.freelancerAddress}</div>}
            </div>
          </div>
          <div style={styles.partySection}>
            <div style={styles.partyLabel}>Bill To</div>
            <div style={styles.partyName}>{data.clientName || 'Client Name'}</div>
            <div style={styles.partyDetails}>
              {data.clientEmail && <div>{data.clientEmail}</div>}
              {data.clientAddress && <div>{data.clientAddress}</div>}
            </div>
          </div>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Description</th>
              <th style={styles.thRight}>Qty</th>
              <th style={styles.thRight}>Rate</th>
              <th style={styles.thRight}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, index) => (
              <tr key={index}>
                <td style={styles.td}>{item.description || '-'}</td>
                <td style={styles.tdRight}>{item.quantity}</td>
                <td style={styles.tdRight}>{formatCurrency(item.rate)}</td>
                <td style={styles.tdRight}>{formatCurrency(item.quantity * item.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={styles.totals}>
          <div style={styles.totalsBox}>
            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Subtotal</span>
              <span style={styles.totalValue}>{formatCurrency(subtotal)}</span>
            </div>
            <div style={styles.grandTotal}>
              <span style={styles.grandTotalLabel}>Total</span>
              <span style={styles.grandTotalValue}>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {data.notes && (
          <div style={styles.notes}>
            <div style={styles.notesLabel}>Notes</div>
            <div style={styles.notesText}>{data.notes}</div>
          </div>
        )}
      </div>
      
      <button style={styles.printButton} onClick={handlePrint}>
        Print Invoice
      </button>
    </div>
  );
}

export default InvoicePreview;
