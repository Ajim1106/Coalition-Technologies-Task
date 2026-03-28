import React from 'react';
import type { Patient } from '../types/patient';
import '../styles/PatientCard.css';

interface PatientCardProps {
  patient: Patient;
}

export const PatientCard: React.FC<PatientCardProps> = ({ patient }) => {
  const name = patient.name?.[0];
  const fullName = name ? `${name.given?.[0] || ''} ${name.family || ''}`.trim() : 'Unknown';
  
  const phone = patient.telecom?.find(t => t.system === 'phone')?.value || '-';
  const email = patient.telecom?.find(t => t.system === 'email')?.value || '-';
  
  const gender = (patient.gender ? patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1) : '-');
  const birthDate = patient.birthDate ? new Date(patient.birthDate).toLocaleDateString() : '-';

  // Calculate age
  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const age = patient.birthDate ? calculateAge(patient.birthDate) : '-';

  return (
    <div className="patient-card">
      <div className="patient-card-header">
        <div className="patient-avatar">
          {fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
        </div>
        <div className="patient-info">
          <h2 className="patient-name">{fullName}</h2>
          <p className="patient-meta">{gender}, {age} years</p>
        </div>
      </div>

      <div className="patient-details">
        <div className="detail-row">
          <span className="detail-label">Date of Birth:</span>
          <span className="detail-value">{birthDate}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Gender:</span>
          <span className="detail-value">{gender}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Contact Number:</span>
          <span className="detail-value">{phone}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email Address:</span>
          <span className="detail-value">{email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Emergency Contact:</span>
          <span className="detail-value">
            {patient.contact?.[0]?.name ? 
              `${patient.contact[0].name.given?.[0] || ''} ${patient.contact[0].name.family || ''}`.trim() 
              : '-'
            }
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Insurance Provider:</span>
          <span className="detail-value">-</span>
        </div>
      </div>
    </div>
  );
};

export default PatientCard;
