import React, { useEffect, useState } from 'react';
import apiService from '../services/apiService';
import type { Patient, BloodPressureReading } from '../types/patient';
import PatientsList from './PatientsList';
import PatientCard from './PatientCard';
import BloodPressureChart from './BloodPressureChart';
import DiagnosticHistory from './DiagnosticHistory';
import LabResults from './LabResults';
import '../styles/Dashboard.css';

export const Dashboard: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bloodPressureData, setBloodPressureData] = useState<BloodPressureReading[]>([]);

  useEffect(() => {
    const fetchPatientsData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all patients data
        const data = await apiService.getAllPatientsList();
        
        // Extract patients from response
        let patientList: Patient[] = [];
        
        if (Array.isArray(data)) {
          patientList = data.map((item: any) => item.resource || item);
        } else if (data.entry && Array.isArray(data.entry)) {
          patientList = data.entry.map((item: any) => item.resource || item);
        }

        setPatients(patientList);
        
        // Select first patient by default (Jessica Taylor)
        if (patientList.length > 0) {
          selectPatient(patientList[0]);
        }
      } catch (err) {
        console.error('Failed to fetch patients data:', err);
        setError('Failed to load patients. Please try again or check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchPatientsData();
  }, []);

  const selectPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    
    // Extract and format blood pressure data
    const readings: BloodPressureReading[] = patient.vitals?.map((vital: any) => ({
      systolic: vital.systolic,
      diastolic: vital.diastolic,
      date: vital.date,
    })) || [];
    
    setBloodPressureData(readings);
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">Loading patients data...</div>
      </div>
    );
  }

  if (error && patients.length === 0) {
    return (
      <div className="dashboard">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className="dashboard">
        <div className="error">No patients data available</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <header className="dashboard-header">
          <h1>Patients Dashboard</h1>
          <p className="subtitle">Healthcare Management System</p>
        </header>

        {/* Main Content */}
        <div className="dashboard-content">
          {/* Left Sidebar - Patients List */}
          <div className="left-sidebar">
            <PatientsList
              patients={patients}
              selectedPatient={selectedPatient}
              onSelectPatient={selectPatient}
            />
          </div>

          {/* Right Panel - Patient Details */}
          <div className="right-panel">
            {selectedPatient ? (
              <>
                {/* Patient Card */}
                <div className="patient-card-section">
                  <PatientCard patient={selectedPatient} />
                </div>

                {/* Blood Pressure Chart */}
                {bloodPressureData.length > 0 && (
                  <div className="chart-section">
                    <h3 className="section-title">Blood Pressure Trend</h3>
                    <div className="chart-container">
                      <BloodPressureChart readings={bloodPressureData} />
                    </div>
                  </div>
                )}

                {/* Lab Results */}
                {selectedPatient.labResults && selectedPatient.labResults.length > 0 && (
                  <div className="results-section">
                    <LabResults labResults={selectedPatient.labResults} />
                  </div>
                )}

                {/* Diagnostic History */}
                {(selectedPatient.diagnosticHistory || selectedPatient.diagnosticList) && (
                  <div className="diagnostic-section">
                    <DiagnosticHistory
                      diagnostics={selectedPatient.diagnosticHistory || selectedPatient.diagnosticList || []}
                      title="Diagnostic History"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="no-selection">Select a patient to view details</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
