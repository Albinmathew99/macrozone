import { useState } from 'react';
import { sendAuth } from './api';

const EMAIL_RULE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
export default function App() {
  const [mode, setMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!EMAIL_RULE.test(email)) {
  setMessage('Please enter a valid email.');
  return;
}
if (mode === 'register' && !PASSWORD_RULE.test(password)) {
  setMessage('Password needs 8+ characters, a capital, a small letter, a number and a symbol.');
  return;
}
    setMessage('');
    setBusy(true);
    try {
      const data = await sendAuth(mode, email, password, fullName);
      if (mode === 'register') {
        setMode('login');
        setMessage('Account created. Please log in.');
      } else {
        sessionStorage.setItem('token', data.token);
        setMessage('Login successful.');
      }
      setPassword('');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Macrozone</h1>
      <h2>{mode === 'login' ? 'Log in' : 'Create account'}</h2>

      <form onSubmit={handleSubmit}>
        {mode === 'register' && (
          <input placeholder="Full name" value={fullName} maxLength={50}
            onChange={(e) => setFullName(e.target.value)} required />
        )}
        <input type="email" placeholder="Email" value={email} maxLength={50}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} maxLength={100}
          onChange={(e) => setPassword(e.target.value)} required />
          {mode === 'register' && (
  <small>At least 8 characters, with a capital, a small letter, a number and a symbol.</small>
)}
        <button disabled={busy}>{busy ? 'Please wait...' : 'Submit'}</button>
      </form>

      <p>{message}</p>

      <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setMessage(''); }}>
        {mode === 'login' ? 'Need an account? Register' : 'Have an account? Log in'}
      </button>
    </main>
  );
}