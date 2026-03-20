import React, { useReducer, useState } from 'react';

const initialState = {
  name: '',
  age: '',
  address: ''
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'set_field':
      return { ...state, [action.field]: action.value };
    case 'submit':
      return { ...action.payload };
    case 'remove':
      return initialState;
    default:
      return state;
  }
};

const Profile = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [form, setForm] = useState({ name: '', age: '', address: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name && !form.age && !form.address) return;
    dispatch({ type: 'submit', payload: form });
    setSubmitted(true);
  };

  const handleRemove = () => {
    dispatch({ type: 'remove' });
    setForm({ name: '', age: '', address: '' });
    setSubmitted(false);
  };

  const hasProfile = state.name || state.age || state.address;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>
            {state.name ? state.name[0].toUpperCase() : '?'}
          </div>
          <div>
            <h2 style={styles.title}>Profile Manager</h2>
            <p style={styles.subtitle}>useReducer — dynamic state</p>
          </div>
        </div>

        {/* Profile Display */}
        <div style={styles.profileBox}>
          <h3 style={styles.sectionLabel}>Current State</h3>
          <div style={styles.stateGrid}>
            {['name', 'age', 'address'].map((key) => (
              <div key={key} style={styles.stateItem}>
                <span style={styles.stateKey}>{key}</span>
                <span style={styles.stateValue}>
                  {state[key] || <em style={{ color: '#aaa' }}>empty</em>}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Inputs */}
        <div style={styles.formSection}>
          <h3 style={styles.sectionLabel}>Edit Profile</h3>
          {['name', 'age', 'address'].map((field) => (
            <div key={field} style={styles.fieldGroup}>
              <label style={styles.label}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input
                name={field}
                type={field === 'age' ? 'number' : 'text'}
                value={form[field]}
                onChange={handleChange}
                placeholder={`Enter ${field}`}
                style={styles.input}
              />
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button onClick={handleSubmit} style={styles.btnAdd}>
            ✓ Add / Update
          </button>
          <button onClick={handleRemove} style={styles.btnRemove}>
            ✕ Clear
          </button>
        </div>

        {submitted && hasProfile && (
          <p style={styles.toast}>✓ Profile updated via dispatch</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Georgia', serif",
    padding: '2rem',
  },
  card: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '20px',
    padding: '2.5rem',
    width: '100%',
    maxWidth: '460px',
    backdropFilter: 'blur(16px)',
    boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
    color: '#fff',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '2rem',
  },
  avatar: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    fontWeight: 'bold',
    flexShrink: 0,
  },
  title: {
    margin: 0,
    fontSize: '1.3rem',
    fontWeight: '700',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    margin: '2px 0 0',
    fontSize: '0.75rem',
    color: '#a78bfa',
    fontFamily: "'Courier New', monospace",
  },
  profileBox: {
    background: 'rgba(255,255,255,0.04)',
    borderRadius: '12px',
    padding: '1rem 1.25rem',
    marginBottom: '1.5rem',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  sectionLabel: {
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: '#a78bfa',
    margin: '0 0 0.75rem',
    fontFamily: "'Courier New', monospace",
  },
  stateGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  stateItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
  },
  stateKey: {
    color: '#94a3b8',
    fontFamily: "'Courier New', monospace",
    fontSize: '0.82rem',
  },
  stateValue: {
    fontWeight: '600',
    color: '#e2e8f0',
  },
  formSection: {
    marginBottom: '1.5rem',
  },
  fieldGroup: {
    marginBottom: '0.9rem',
  },
  label: {
    display: 'block',
    fontSize: '0.75rem',
    color: '#94a3b8',
    marginBottom: '0.3rem',
    fontFamily: "'Courier New', monospace",
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '8px',
    padding: '0.6rem 0.9rem',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  },
  actions: {
    display: 'flex',
    gap: '0.75rem',
  },
  btnAdd: {
    flex: 1,
    padding: '0.7rem',
    background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontWeight: '700',
    fontSize: '0.9rem',
    cursor: 'pointer',
    letterSpacing: '0.5px',
  },
  btnRemove: {
    flex: 1,
    padding: '0.7rem',
    background: 'rgba(239,68,68,0.15)',
    color: '#f87171',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: '10px',
    fontWeight: '700',
    fontSize: '0.9rem',
    cursor: 'pointer',
    letterSpacing: '0.5px',
  },
  toast: {
    marginTop: '1rem',
    textAlign: 'center',
    fontSize: '0.8rem',
    color: '#86efac',
    fontFamily: "'Courier New', monospace",
  },
};

export default Profile;
