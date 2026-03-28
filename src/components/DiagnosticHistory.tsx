import React from 'react';
import '../styles/DiagnosticHistory.css';

interface Diagnostic {
  name?: string;
  description?: string;
  status?: string;
  date?: string;
}

interface DiagnosticHistoryProps {
  diagnostics: Diagnostic[];
  title?: string;
}

export const DiagnosticHistory: React.FC<DiagnosticHistoryProps> = ({ 
  diagnostics, 
  title = 'Diagnostic History' 
}) => {
  return (
    <div className="diagnostic-history">
      <h3 className="section-title">{title}</h3>
      
      <ul className="diagnostic-list">
        {diagnostics && diagnostics.length > 0 ? (
          diagnostics.map((diagnostic, index) => (
            <li key={index} className="diagnostic-item">
              <div className="diagnostic-content">
                <h4 className="diagnostic-name">{diagnostic.name || 'Unknown'}</h4>
                {diagnostic.description && (
                  <p className="diagnostic-description">{diagnostic.description}</p>
                )}
                {diagnostic.date && (
                  <p className="diagnostic-date">
                    {new Date(diagnostic.date).toLocaleDateString()}
                  </p>
                )}
              </div>
              {diagnostic.status && (
                <span className={`diagnostic-status ${diagnostic.status}`}>
                  {diagnostic.status}
                </span>
              )}
            </li>
          ))
        ) : (
          <li className="no-data">No diagnostic records available</li>
        )}
      </ul>
    </div>
  );
};

export default DiagnosticHistory;
