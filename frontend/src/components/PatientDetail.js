import React, { useState, useEffect } from 'react';
import './PatientDetail.css';
import { apiService } from '../services/apiService';

const PatientDetail = ({ patientId, onBack }) => {
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatientData = async () => {
      setLoading(true);
      try {
        // Fetch patient data using apiService.getPatient(patientId)
        const patientData = await apiService.getPatient(patientId);
        setPatient(patientData);
        
        // Fetch patient records using apiService.getPatientRecords(patientId)
        const response = await apiService.getPatientRecords(patientId);
        setRecords(response.records || []);
        
        setError(null);
      } catch (err) {
        setError(err.message);
        setPatient(null);
        setRecords([]);
      } finally {
        setLoading(false);
      }
    };

    if (patientId) {
      fetchPatientData();
    }
  }, [patientId]);

  if (loading) {
    return (
      <div className="patient-detail-container">
        <div className="loading">Loading patient details...</div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="patient-detail-container">
        <div className="error">Error loading patient: {error || 'Patient not found'}</div>
        <button onClick={onBack} className="back-btn">Back to List</button>
      </div>
    );
  }

  return (
    <div className="patient-detail-container">
      <div className="patient-detail-header">
        <button onClick={onBack} className="back-btn">← Back to List</button>
      </div>

      <div className="patient-detail-content">
        <div className="patient-info-section">
          <h2>Patient Information</h2>
          <div className='patient-info-grid'>
            <div className='info-item'>
              <div className='info-label'>Name:</div>
              <div className='info-value'>{patient.name}</div>
            </div>
            <div className='info-item'>
              <div className='info-label'>Email:</div>
              <div className='info-value'>{patient.email}</div>
            </div>
            <div className='info-item'>
              <div className='info-label'>Date of Birth:</div>
              <div className='info-value'>{patient.dateOfBirth}</div>
            </div>
            <div className='info-item'>
              <div className='info-label'>Gender:</div>
              <div className='info-value'>{patient.gender}</div>
            </div>
            <div className='info-item'>
              <div className='info-label'>Phone:</div>
              <div className='info-value'>{patient.phone}</div>
            </div>
            <div className='info-item'>
              <div className='info-label'>Address:</div>
              <div className='info-value'>{patient.address}</div>
            </div>
            <div className='info-item'>
              <div className='info-label'>Wallet Address:</div>
              <div className='info-value wallet'>{patient.walletAddress}</div>
            </div>
          </div>
        </div>

        <div className="patient-records-section">
          <h2>Medical Records ({records.length})</h2>
          <div className='records-list'>
            {records.length === 0 ? (
              <div className="no-records">
                <p>No medical records found for this patient</p>
              </div>
            ) : (
              records.map((record) => (
                <div key={record.id} className='record-card'>
                  <div className='record-header'>
                    <div className='record-title'>{record.title}</div>
                    <div className={`record-type ${record.type.toLowerCase()}`}>{record.type}</div>
                  </div>
                  <div className='record-description'>{record.description}</div>
                  <div className='record-meta'>
                    <div className='record-meta-item'>
                      <strong>Doctor:</strong> {record.doctor}
                    </div>
                    <div className='record-meta-item'>
                      <strong>Hospital:</strong> {record.hospital}
                    </div>
                    <div className='record-meta-item'>
                      <strong>Date:</strong> {new Date(record.date).toLocaleDateString()}
                    </div>
                    <div className='record-meta-item'>
                      <strong>Status:</strong> <span className={`record-status ${record.status.toLowerCase()}`}>{record.status}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;


