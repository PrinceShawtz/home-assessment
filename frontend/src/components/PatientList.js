import React, { useState, useEffect, useCallback } from 'react';
import './PatientList.css';
import { apiService } from '../services/apiService';

const PatientList = ({ onSelectPatient }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      // Call apiService.getPatients with appropriate parameters (page, limit, search)
      const data = await apiService.getPatients(currentPage, 10, searchTerm);
      
      // Update the patients state with the response data
      setPatients(data.patients || []);
      // Update the pagination state
      setPagination(data.pagination || null);
      
      setError(null);
    } catch (err) {
      // Handle loading and error states
      setError(err.message);
      setPatients([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handleSearch = (e) => {
    // Handle search input changes
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on new search
  };

  if (loading) {
    return (
      <div className="patient-list-container">
        <div className="loading">Loading patients...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="patient-list-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="patient-list-container">
      <div className="patient-list-header">
        <h2>Patients</h2>
        <input
          type="text"
          autoFocus
          placeholder="Search patients..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <div className="patient-list">
        {patients.length === 0 ? (
          <div className="no-patients">
            <p>No patients found</p>
          </div>
        ) : (
          patients.map((patient) => (
          <div
            key={patient.id}
            className="patient-card"
            onClick={() => onSelectPatient(patient.id)}
          >
            <div className='patient-card-header'>
              <div className='patient-name'>{patient.name}</div>
              <div className='patient-id'>{patient.id}</div>
            </div>
            <div className='patient-info'>
              <div className='patient-info-item'>
                <strong>Email:</strong> {patient.email}
              </div>
              <div className='patient-info-item'>
                <strong>Phone:</strong> {patient.phone}
              </div>
            </div>
            <div className='patient-wallet'>
              <strong>Wallet:</strong> {patient.walletAddress}
            </div>
          </div>
          ))
        )}
      </div>

      {pagination && pagination.totalPages > 0 && (
        <div className="pagination">
          <Pagination page={currentPage} totalPages={pagination.totalPages} onPageChange={setCurrentPage} />
        </div>
      )}
    </div>
  );
};

const Pagination = ({ page, totalPages, onPageChange }) => {
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <React.Fragment>
      <button className='pagination-info' disabled={page === 1} onClick={() => onPageChange(page - 1)}>Prev</button>
      {pages.map((p) => (
        <button key={p} className={p === page ? 'active' : ''} onClick={() => onPageChange(p)}>
          {p}
        </button>
      ))}
      <button className='pagination-info' disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
    </React.Fragment>
  );
}

export default PatientList;


