import React from 'react';
import type { Patient } from '../types/patient';
import '../styles/PatientsList.css';

interface PatientsListProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient) => void;
}

export const PatientsList: React.FC<PatientsListProps> = ({
  patients,
  selectedPatient,
  onSelectPatient,
}) => {
  const getPatientInitials = (patient: Patient): string => {
    const name = patient.name?.[0];
    if (name) {
      const first = name.given?.[0]?.charAt(0) || '';
      const last = name.family?.charAt(0) || '';
      return (first + last).toUpperCase();
    }
    return '??';
  };

  const getFullName = (patient: Patient): string => {
    const name = patient.name?.[0];
    if (name) {
      return `${name.given?.[0] || ''} ${name.family || ''}`.trim();
    }
    return 'Unknown';
  };

  const getPatientAge = (birthDate: string | undefined): string => {
    if (!birthDate) return 'N/A';
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return `${age}`;
  };

  return (
    <div className="patients-list">
      <div className="patients-header">
        <h2>Patients</h2>
        <button className="search-btn">🔍</button>
      </div>

      <div className="patients-scroll">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className={`patient-item ${
              selectedPatient?.id === patient.id ? 'active' : ''
            }`}
            onClick={() => onSelectPatient(patient)}
          >
            <div className="patient-item-avatar">
              {getPatientInitials(patient)}
            </div>
            <div className="patient-item-info">
              <h3 className="patient-item-name">{getFullName(patient)}</h3>
              <p className="patient-item-meta">
                {patient.gender ? patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1) : 'N/A'}, {getPatientAge(patient.birthDate)} years
              </p>
            </div>
            <button className="patient-action-btn">⋯</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientsList;
