import React, { useState } from 'react';

function Register({ onRegister, onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (name && email && password) {
      onRegister({ name, email });
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#28688bda" }}>
      <div style={{ width: "350px", background: "white", padding: "30px", borderRadius: "15px", textAlign: "center" }}>
        <h2>Register</h2>
        <input 
          type="text" 
          placeholder="Name" 
          style={{ width: "100%", margin: "10px 0", padding: "10px", borderRadius: "5px", border: "1px solid #ddd" }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="email" 
          placeholder="Email" 
          style={{ width: "100%", margin: "10px 0", padding: "10px", borderRadius: "5px", border: "1px solid #ddd" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          style={{ width: "100%", margin: "10px 0", padding: "10px", borderRadius: "5px", border: "1px solid #ddd" }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button 
          style={{ width: "100%", padding: "10px", backgroundColor: "#28688bda", color: "white", border: "none", borderRadius: "5px" }}
          onClick={handleRegister}
        >
          Register
        </button>
        <p style={{ marginTop: "15px" }}>
          Already have account?
          <span style={{ color: "#28688bda", cursor: "pointer", marginLeft: "5px" }} onClick={() => onNavigate('login')}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;