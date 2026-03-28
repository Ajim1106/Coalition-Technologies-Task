import React from 'react';
import '../styles/LabResults.css';

interface LabResult {
  testName?: string;
  value?: string;
  unit?: string;
  date?: string;
  status?: string;
}

interface LabResultsProps {
  labResults: LabResult[];
}

export const LabResults: React.FC<LabResultsProps> = ({ labResults }) => {
  return (
    <div className="lab-results">
      <h3 className="section-title">Lab Results</h3>
      
      <table className="results-table">
        <thead>
          <tr>
            <th>Test Name</th>
            <th>Result</th>
            <th>Unit</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {labResults && labResults.length > 0 ? (
            labResults.map((result, index) => (
              <tr key={index}>
                <td>{result.testName || '-'}</td>
                <td className={`result-value ${result.status || ''}`}>{result.value || '-'}</td>
                <td>{result.unit || '-'}</td>
                <td>{result.date ? new Date(result.date).toLocaleDateString() : '-'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="no-data">No lab results available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LabResults;
