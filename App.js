import React, { useState, useEffect, useRef } from 'react';
import { Container, TextField, Button, Paper, Typography, Select, MenuItem } from '@mui/material';
import EmployeeTable from './Table';
import './App.css';

const USERS_API = 'https://jsonplaceholder.typicode.com/users';

const RailwayManager = () => {
  const [entries, setEntries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [entryData, setEntryData] = useState({ id: null, name: '', email: '', employeeId: '', department: '', yearsOfService: '' });
  const [editingMode, setEditingMode] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await fetch(USERS_API);
      const users = await response.json();
      
      const combinedData = users.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        employeeId: `RW${user.id * 1000}`,
        department: ['Operations', 'Maintenance', 'Administration', 'Engineering'][user.id % 4],
        yearsOfService: (user.id % 15) + 1
      }));

      setEntries(combinedData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEntryData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    
    if (!entryData.name || !entryData.email || !entryData.employeeId || !entryData.department || !entryData.yearsOfService) {
      alert("Please fill all fields before submitting.");
      return;
    }

    editingMode ? modifyEntry(entryData.id) : addEntry();
    resetForm();
  };

  const addEntry = () => {
    setEntries([{ id: Date.now(), ...entryData }, ...entries]);
  };

  const modifyEntry = (id) => {
    setEntries(entries.map(item => (item.id === id ? { ...item, ...entryData } : item)));
  };

  const removeEntry = (id) => {
    setEntries(entries.filter(item => item.id !== id));
  };

  const editEntry = (entry) => {
    setEntryData(entry);
    setEditingMode(true);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetForm = () => {
    setEntryData({ id: null, name: '', email: '', employeeId: '', department: '', yearsOfService: '' });
    setEditingMode(false);
  };

  const filteredEntries = entries.filter(entry =>
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.employeeId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="lg" className="container">
      <Typography variant="h3" gutterBottom align="center" className="header" style={{ color: 'black' }}>
        Railway Department Management System
      </Typography>

      <Paper ref={formRef} elevation={3} className="form-container updated-form">
        <form onSubmit={handleFormSubmit} className="form">
          <TextField fullWidth label="Full Name" name="name" placeholder="Enter full name" value={entryData.name} onChange={handleInputChange} margin="normal" className="input-field" style={{ color: 'black' }} />
          <TextField fullWidth label="Email Address" name="email" placeholder="Enter email address" value={entryData.email} onChange={handleInputChange} margin="normal" className="input-field" style={{ color: 'black' }} />
          <TextField fullWidth label="Employee ID" name="employeeId" placeholder="Enter employee ID" value={entryData.employeeId} onChange={handleInputChange} margin="normal" className="input-field" style={{ color: 'black' }} />
          <TextField fullWidth label="Department" name="department" placeholder="Enter department" value={entryData.department} onChange={handleInputChange} margin="normal" className="input-field" style={{ color: 'black' }} />
          <Select fullWidth name="yearsOfService" value={entryData.yearsOfService} onChange={handleInputChange} displayEmpty margin="normal" className="input-field" style={{ color: 'black' }}>
            <MenuItem value="" disabled>Select Years of Service</MenuItem>
            <MenuItem value={1}>1-5 Years</MenuItem>
            <MenuItem value={2}>6-10 Years</MenuItem>
            <MenuItem value={3}>11-15 Years</MenuItem>
            <MenuItem value={4}>16+ Years</MenuItem>
          </Select>
          <div className="button-group">
            <Button type="submit" variant="contained" className="submit-button">
              {editingMode ? 'Update' : 'Add'}
            </Button>
            <Button variant="outlined" onClick={resetForm} className="reset-button">
              Reset
            </Button>
          </div>
        </form>
      </Paper>

      <TextField fullWidth label="Search Employees" variant="outlined" placeholder="Search by name, email, or employee ID" value={searchQuery} onChange={handleSearchChange} margin="normal" className="search-bar" style={{ color: 'black' }} />

      <EmployeeTable entries={filteredEntries} editEntry={editEntry} removeEntry={removeEntry} />
    </Container>
  );
};

export default RailwayManager;
