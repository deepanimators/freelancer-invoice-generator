import React from 'react';

const formStyles = {
  form: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  section: {
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#333',
    borderBottom: '2px solid #007bff',
    paddingBottom: '5px',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: '500',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    minHeight: '80px',
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  itemRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '10px',
    alignItems: 'flex-end',
  },
  itemInput: {
    flex: '2',
  },
  itemInputSmall: {
    flex: '1',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '10px',
  },
  removeButton: {
    backgroundColor: '#dc3545',
    color: 'white',
    padding: '8px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

function InvoiceForm({ data, onDataChange }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onDataChange({ ...data, [name]: value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...data.items];
    newItems[index] = { ...newItems[index], [field]: value };
    onDataChange({ ...data, items: newItems });
  };

  const addItem = () => {
    onDataChange({
      ...data,
      items: [...data.items, { description: '', quantity: 1, rate: 0 }],
    });
  };

  const removeItem = (index) => {
    if (data.items.length > 1) {
      const newItems = data.items.filter((_, i) => i !== index);
      onDataChange({ ...data, items: newItems });
    }
  };

  return (
    <div style={formStyles.form}>
      <div style={formStyles.section}>
        <h3 style={formStyles.sectionTitle}>Freelancer Details</h3>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Name</label>
          <input
            type="text"
            name="freelancerName"
            value={data.freelancerName}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="Your Name"
          />
        </div>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Email</label>
          <input
            type="email"
            name="freelancerEmail"
            value={data.freelancerEmail}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div style={formStyles.section}>
        <h3 style={formStyles.sectionTitle}>Client Details</h3>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Client Name</label>
          <input
            type="text"
            name="clientName"
            value={data.clientName}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="Client Name"
          />
        </div>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Client Email</label>
          <input
            type="email"
            name="clientEmail"
            value={data.clientEmail}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="client@email.com"
          />
        </div>
      </div>

      <div style={formStyles.section}>
        <h3 style={formStyles.sectionTitle}>Invoice Details</h3>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Invoice Number</label>
          <input
            type="text"
            name="invoiceNumber"
            value={data.invoiceNumber}
            onChange={handleInputChange}
            style={formStyles.input}
            placeholder="INV-001"
          />
        </div>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Invoice Date</label>
          <input
            type="date"
            name="invoiceDate"
            value={data.invoiceDate}
            onChange={handleInputChange}
            style={formStyles.input}
          />
        </div>
        <div style={formStyles.inputGroup}>
          <label style={formStyles.label}>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={data.dueDate}
            onChange={handleInputChange}
            style={formStyles.input}
          />
        </div>
      </div>

      <div style={formStyles.section}>
        <h3 style={formStyles.sectionTitle}>Line Items</h3>
        {data.items.map((item, index) => (
          <div key={index} style={formStyles.itemRow}>
            <div style={formStyles.itemInput}>
              <label style={formStyles.label}>Description</label>
              <input
                type="text"
                value={item.description}
                onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                style={formStyles.input}
                placeholder="Service description"
              />
            </div>
            <div style={formStyles.itemInputSmall}>
              <label style={formStyles.label}>Qty</label>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => handleItemChange(index, 'quantity', e.target.value === '' ? 1 : Number(e.target.value))}
                style={formStyles.input}
                min="1"
              />
            </div>
            <div style={formStyles.itemInputSmall}>
              <label style={formStyles.label}>Rate ($)</label>
              <input
                type="number"
                value={item.rate}
                onChange={(e) => handleItemChange(index, 'rate', e.target.value === '' ? 0 : Number(e.target.value))}
                style={formStyles.input}
                min="0"
                step="0.01"
              />
            </div>
            <button
              type="button"
              onClick={() => removeItem(index)}
              style={formStyles.removeButton}
              disabled={data.items.length === 1}
            >
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={addItem} style={formStyles.button}>
          Add Item
        </button>
      </div>

      <div style={formStyles.section}>
        <h3 style={formStyles.sectionTitle}>Notes</h3>
        <div style={formStyles.inputGroup}>
          <textarea
            name="notes"
            value={data.notes}
            onChange={handleInputChange}
            style={formStyles.textarea}
            placeholder="Additional notes or terms..."
          />
        </div>
      </div>
    </div>
  );
}

export default InvoiceForm;
