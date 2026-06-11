import React, { useState, useContext } from 'react';
import { myContext } from "../context.jsx"; 

export const Profile = () => {
  const { user, setUser } = useContext(myContext);

  const [profile, setProfile] = useState(() => {
    const savedUser = localStorage.getItem('currentUser');

    return savedUser ? JSON.parse(savedUser) : { name: "Guest", email: "", pass: "" };
  });

  const [isEditing, setIsEditing] = useState(false);

  const [tempName, setTempName] = useState(profile.name);
  const [tempEmail, setTempEmail] = useState(profile.email);
  const [tempPassword, setTempPassword] = useState(profile.pass);

  const handleSave = () => {
    const updatedProfile = {
      name: tempName,
      email: tempEmail,
      pass: tempPassword 
    };

    setProfile(updatedProfile);
    localStorage.setItem('currentUser', JSON.stringify(updatedProfile));

    if (setUser) {
      const updatedUserDatabase = user.map((u) => 
        u.email === profile.email ? { ...u, name: tempName, email: tempEmail, pass: tempPassword } : u
      );
      setUser(updatedUserDatabase);
    }
    
    setIsEditing(false); 
  };

  const handleCancel = () => {
    setTempName(profile.name);
    setTempEmail(profile.email);
    setTempPassword(profile.pass);
    setIsEditing(false); 
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'sans-serif' }}>
      <h2>User Profile</h2>
      
      {!isEditing ? (
        <div>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Password:</strong> ••••••••</p>
          
          <button onClick={() => setIsEditing(true)} style={{ padding: '8px 16px', cursor: 'pointer' }}>
            Edit Profile
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '4px' }}>Name:</label>
            <input 
              type="text" 
              value={tempName} 
              onChange={(e) => setTempName(e.target.value)} 
              style={{ width: '100%', padding: '6px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '4px' }}>Email:</label>
            <input 
              type="email" 
              value={tempEmail} 
              onChange={(e) => setTempEmail(e.target.value)} 
              style={{ width: '100%', padding: '6px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '4px' }}>New Password:</label>
            <input 
              type="password" 
              value={tempPassword} 
              onChange={(e) => setTempPassword(e.target.value)} 
              style={{ width: '100%', padding: '6px' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button onClick={handleSave} style={{ padding: '6px 12px', background: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
              Save
            </button>
            <button onClick={handleCancel} style={{ padding: '6px 12px', background: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};