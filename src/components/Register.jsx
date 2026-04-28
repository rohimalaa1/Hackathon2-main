import React, { useState } from 'react';
import { registerAPI } from '../services/api';

function Register({ onRegister, onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) return setError('Please fill all fields');
    setLoading(true);
    setError('');
    try {
      const data = await registerAPI(name, email, password);
      if (data.token) {
        localStorage.setItem('token', data.token);
        onRegister(data.user);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch {
      setError('Server error, try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height:"100vh", display:"flex", justifyContent:"center", alignItems:"center", background:"#28688bda" }}>
      <div style={{ width:"350px", background:"white", padding:"30px", borderRadius:"15px", textAlign:"center" }}>
        <h2>Register</h2>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <input type="text" placeholder="Name"
          style={{ width:"100%", margin:"10px 0", padding:"10px", borderRadius:"5px", border:"1px solid #ddd" }}
          value={name} onChange={e => setName(e.target.value)} />
        <input type="email" placeholder="Email"
          style={{ width:"100%", margin:"10px 0", padding:"10px", borderRadius:"5px", border:"1px solid #ddd" }}
          value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password"
          style={{ width:"100%", margin:"10px 0", padding:"10px", borderRadius:"5px", border:"1px solid #ddd" }}
          value={password} onChange={e => setPassword(e.target.value)} />
        <button
          style={{ width:"100%", padding:"10px", backgroundColor:"#28688bda", color:"white", border:"none", borderRadius:"5px" }}
          onClick={handleRegister} disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
        <p style={{ marginTop:"15px" }}>
          Already have account?
          <span style={{ color:"#28688bda", cursor:"pointer", marginLeft:"5px" }} onClick={() => onNavigate('login')}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;