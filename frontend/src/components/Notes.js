import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchNotes();
    }
    // eslint-disable-next-line
  }, [token, navigate]);

  const fetchNotes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/notes', {
        headers: { 'x-auth-token': token }
      });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      if(err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/notes', 
        { title, content }, 
        { headers: { 'x-auth-token': token } }
      );
      setNotes([res.data, ...notes]);
      setTitle('');
      setContent('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`, {
        headers: { 'x-auth-token': token }
      });
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>My CloudNotes</h2>
          <button onClick={handleLogout} style={{ background: 'red', color: 'white' }}>Logout</button>
      </div>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required style={{ display: 'block', margin: '5px 0', width: '100%' }} />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" required style={{ display: 'block', margin: '5px 0', width: '100%' }} />
        <button type="submit">Add Note</button>
      </form>

      <div>
        {notes.map(note => (
          <div key={note._id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => handleDelete(note._id)} style={{ background: 'orange' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;