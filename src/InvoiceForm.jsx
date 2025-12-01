import React from 'react';

const styles = {
  form: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
  },
  section: {
    marginBottom: '25px',
  },
  sectionTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '15px',
    paddingBottom: '8px',
    borderBottom: '2px solid #3498db',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '500',
    color: '#555',
    fontSize: '0.9rem',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    transition: 'border-color 0.2s',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    minHeight: '80px',
    resize: 'vertical',
  },
  itemRow: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr auto',
    gap: '10px',
    marginBottom: '10px',
    alignItems: 'end',
  },
  button: {
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#3498db',
    color: '#fff',
    marginTop: '10px',
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    padding: '10px 14px',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
  },
};

function InvoiceForm({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...data.items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    onChange({
      ...data,
      items: [...data.items, { description: '', quantity: 1, rate: 0 }],
    });
  };

  const removeItem = (index) => {
    if (data.items.length > 1) {
      const newItems = data.items.filter((_, i) => i !== index);
      onChange({ ...data, items: newItems });
    }
  };

  return (
    <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Your Information</h3>
        <div style={styles.formGroup}>
          <label style={styles.label}>Name</label>
          <input
            type="text"
            style={styles.input}
            value={data.freelancerName}
            onChange={(e) => handleChange('freelancerName', e.target.value)}
            placeholder="Your full name"
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            style={styles.input}
            value={data.freelancerEmail}
            onChange={(e) => handleChange('freelancerEmail', e.target.value)}
            placeholder="your@email.com"
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Address</label>
          <textarea
            style={styles.textarea}
            value={data.freelancerAddress}
            onChange={(e) => handleChange('freelancerAddress', e.target.value)}
            placeholder="Your business address"
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Client Information</h3>
        <div style={styles.formGroup}>
          <label style={styles.label}>Client Name</label>
          <input
            type="text"
            style={styles.input}
            value={data.clientName}
            onChange={(e) => handleChange('clientName', e.target.value)}
            placeholder="Client's name or company"
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Client Email</label>
          <input
            type="email"
            style={styles.input}
            value={data.clientEmail}
            onChange={(e) => handleChange('clientEmail', e.target.value)}
            placeholder="client@email.com"
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Client Address</label>
          <textarea
            style={styles.textarea}
            value={data.clientAddress}
            onChange={(e) => handleChange('clientAddress', e.target.value)}
            placeholder="Client's address"
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Invoice Details</h3>
        <div style={styles.row}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Invoice Number</label>
            <input
              type="text"
              style={styles.input}
              value={data.invoiceNumber}
              onChange={(e) => handleChange('invoiceNumber', e.target.value)}
              placeholder="INV-001"
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Invoice Date</label>
            <input
              type="date"
              style={styles.input}
              value={data.invoiceDate}
              onChange={(e) => handleChange('invoiceDate', e.target.value)}
            />
          </div>
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Due Date</label>
          <input
            type="date"
            style={styles.input}
            value={data.dueDate}
            onChange={(e) => handleChange('dueDate', e.target.value)}
          />
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Invoice Items</h3>
        {data.items.map((item, index) => (
          <div key={index} style={styles.itemRow}>
            <div>
              <label style={styles.label}>Description</label>
              <input
                type="text"
                style={styles.input}
                value={item.description}
                onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                placeholder="Service description"
              />
            </div>
            <div>
              <label style={styles.label}>Quantity</label>
              <input
                type="number"
                style={styles.input}
                value={item.quantity}
                onChange={(e) => handleItemChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                min="0"
                step="0.5"
              />
            </div>
            <div>
              <label style={styles.label}>Rate ($)</label>
              <input
                type="number"
                style={styles.input}
                value={item.rate}
                onChange={(e) => handleItemChange(index, 'rate', parseFloat(e.target.value) || 0)}
                min="0"
                step="0.01"
              />
            </div>
            <button
              type="button"
              style={{ ...styles.button, ...styles.removeButton }}
              onClick={() => removeItem(index)}
              disabled={data.items.length === 1}
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          style={{ ...styles.button, ...styles.addButton }}
          onClick={addItem}
        >
          + Add Item
        </button>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Additional Notes</h3>
        <div style={styles.formGroup}>
          <textarea
            style={styles.textarea}
            value={data.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Payment terms, thank you message, etc."
          />
        </div>
      </div>
    </form>
  );
}

export default InvoiceForm;
