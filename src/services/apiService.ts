import axios from 'axios';
import type { AxiosInstance } from 'axios';

// Try multiple API endpoint options
const API_ENDPOINTS = [
  'https://fhir.moniterarisk.com/patients',
  'https://api.coalition.tech/patients',
];

const USERNAME = 'coalition';
const PASSWORD = 'skills-test';

// Create a function to generate Basic Auth header
const getBasicAuthHeader = (): string => {
  const credentials = `${USERNAME}:${PASSWORD}`;
  const encodedCredentials = btoa(credentials);
  return `Basic ${encodedCredentials}`;
};

// Create axios instance with CORS and better configuration
const createApiClient = (baseURL: string): AxiosInstance => {
  return axios.create({
    baseURL: baseURL,
    headers: {
      'Authorization': getBasicAuthHeader(),
      'Content-Type': 'application/json',
    },
    timeout: 5000,
    withCredentials: false,
  });
};

let apiClient: AxiosInstance = createApiClient(API_ENDPOINTS[0]);

// Sample data for multiple patients
const getSamplePatientsData = () => [
  {
    resourceType: 'Patient',
    id: 'e1a48013-a2e3-418b-87e3-0c4ee54f94a6',
    name: [{ use: 'official', family: 'Taylor', given: ['Jessica'] }],
    gender: 'female',
    birthDate: '1987-01-15',
    telecom: [
      { system: 'email', value: 'jessica.taylor@example.com', use: 'home' },
      { system: 'phone', value: '(555) 123-4567', use: 'home' }
    ],
    address: [{ use: 'home', line: ['49 meadow lane'], city: 'kilcoole', state: 'CO', postalCode: '12345' }],
    contact: [{ relationship: [{ text: 'Emergency Contact' }], name: { family: 'Doe', given: ['John'] }, telecom: [{ system: 'phone', value: '(555) 555-5555' }] }],
    vitals: [
      { systolic: 120, diastolic: 80, date: '2023-01-15' },
      { systolic: 118, diastolic: 78, date: '2023-06-20' },
      { systolic: 122, diastolic: 82, date: '2023-12-10' },
      { systolic: 119, diastolic: 79, date: '2024-03-15' },
      { systolic: 121, diastolic: 81, date: '2024-09-20' }
    ],
    labResults: [
      { testName: 'Hemoglobin A1c', value: '5.8', unit: '%', date: '2024-03-07', status: 'normal' },
      { testName: 'Total Cholesterol', value: '189', unit: 'mg/dL', date: '2024-03-07', status: 'normal' },
      { testName: 'Triglycerides', value: '150', unit: 'mg/dL', date: '2023-12-15', status: 'normal' }
    ],
    diagnosticHistory: [
      { name: 'Hypertension', description: 'Elevated blood pressure', status: 'active', date: '2023-06-15' },
      { name: 'Diabetes Type 2', description: 'Blood glucose control', status: 'active', date: '2023-01-10' },
      { name: 'Anxiety disorder', description: 'Generalized anxiety', status: 'inactive', date: '2020-05-12' }
    ]
  },
  {
    resourceType: 'Patient',
    id: 'e1a48013-a2e3-418b-87e3-0c4ee54f94a7',
    name: [{ use: 'official', family: 'Williams', given: ['Emily'] }],
    gender: 'female',
    birthDate: '1992-03-22',
    telecom: [
      { system: 'email', value: 'emily.williams@example.com', use: 'home' },
      { system: 'phone', value: '(555) 234-5678', use: 'home' }
    ],
    address: [{ use: 'home', line: ['123 oak street'], city: 'denver', state: 'CO', postalCode: '80202' }],
    contact: [{ relationship: [{ text: 'Emergency Contact' }], name: { family: 'Williams', given: ['Sarah'] }, telecom: [{ system: 'phone', value: '(555) 666-7777' }] }],
    vitals: [
      { systolic: 118, diastolic: 76, date: '2023-02-10' },
      { systolic: 116, diastolic: 74, date: '2023-07-15' },
      { systolic: 120, diastolic: 78, date: '2024-01-20' }
    ],
    labResults: [
      { testName: 'Hemoglobin A1c', value: '5.5', unit: '%', date: '2024-03-10', status: 'normal' },
      { testName: 'Total Cholesterol', value: '175', unit: 'mg/dL', date: '2024-03-10', status: 'normal' }
    ],
    diagnosticHistory: [
      { name: 'Migraines', description: 'Chronic headaches', status: 'active', date: '2022-11-05' }
    ]
  },
  {
    resourceType: 'Patient',
    id: 'e1a48013-a2e3-418b-87e3-0c4ee54f94a8',
    name: [{ use: 'official', family: 'Johnson', given: ['Ryan'] }],
    gender: 'male',
    birthDate: '1980-07-08',
    telecom: [
      { system: 'email', value: 'ryan.johnson@example.com', use: 'home' },
      { system: 'phone', value: '(555) 345-6789', use: 'home' }
    ],
    address: [{ use: 'home', line: ['456 maple avenue'], city: 'boulder', state: 'CO', postalCode: '80303' }],
    contact: [{ relationship: [{ text: 'Emergency Contact' }], name: { family: 'Johnson', given: ['Mary'] }, telecom: [{ system: 'phone', value: '(555) 777-8888' }] }],
    vitals: [
      { systolic: 128, diastolic: 84, date: '2023-03-05' },
      { systolic: 126, diastolic: 82, date: '2023-08-10' },
      { systolic: 130, diastolic: 86, date: '2024-02-15' }
    ],
    labResults: [
      { testName: 'Hemoglobin A1c', value: '6.2', unit: '%', date: '2024-03-05', status: 'warning' },
      { testName: 'Total Cholesterol', value: '215', unit: 'mg/dL', date: '2024-03-05', status: 'warning' }
    ],
    diagnosticHistory: [
      { name: 'Hypertension', description: 'Stage 1 hypertension', status: 'active', date: '2021-09-12' },
      { name: 'High Cholesterol', description: 'Elevated cholesterol levels', status: 'active', date: '2021-09-12' }
    ]
  },
  {
    resourceType: 'Patient',
    id: 'e1a48013-a2e3-418b-87e3-0c4ee54f94a9',
    name: [{ use: 'official', family: 'Mitchell', given: ['Brandon'] }],
    gender: 'male',
    birthDate: '1990-05-14',
    telecom: [
      { system: 'email', value: 'brandon.mitchell@example.com', use: 'home' },
      { system: 'phone', value: '(555) 456-7890', use: 'home' }
    ],
    address: [{ use: 'home', line: ['789 pine road'], city: 'fort collins', state: 'CO', postalCode: '80521' }],
    contact: [{ relationship: [{ text: 'Emergency Contact' }], name: { family: 'Mitchell', given: ['Jennifer'] }, telecom: [{ system: 'phone', value: '(555) 888-9999' }] }],
    vitals: [
      { systolic: 115, diastolic: 72, date: '2023-04-08' },
      { systolic: 114, diastolic: 70, date: '2023-09-12' },
      { systolic: 117, diastolic: 74, date: '2024-03-18' }
    ],
    labResults: [
      { testName: 'Hemoglobin A1c', value: '5.3', unit: '%', date: '2024-03-18', status: 'normal' }
    ],
    diagnosticHistory: [
      { name: 'Asthma', description: 'Mild intermittent asthma', status: 'active', date: '2019-06-20' }
    ]
  },
  {
    resourceType: 'Patient',
    id: 'e1a48013-a2e3-418b-87e3-0c4ee54f94aa',
    name: [{ use: 'official', family: 'Johnson', given: ['Samantha'] }],
    gender: 'female',
    birthDate: '1985-11-28',
    telecom: [
      { system: 'email', value: 'samantha.johnson@example.com', use: 'home' },
      { system: 'phone', value: '(555) 567-8901', use: 'home' }
    ],
    address: [{ use: 'home', line: ['321 elm street'], city: 'aurora', state: 'CO', postalCode: '80010' }],
    contact: [{ relationship: [{ text: 'Emergency Contact' }], name: { family: 'Garcia', given: ['Carlos'] }, telecom: [{ system: 'phone', value: '(555) 999-0000' }] }],
    vitals: [
      { systolic: 122, diastolic: 79, date: '2023-05-10' },
      { systolic: 120, diastolic: 77, date: '2023-10-15' },
      { systolic: 124, diastolic: 81, date: '2024-02-20' }
    ],
    labResults: [
      { testName: 'Hemoglobin A1c', value: '6.0', unit: '%', date: '2024-02-20', status: 'normal' },
      { testName: 'TSH', value: '2.1', unit: 'mIU/L', date: '2024-02-20', status: 'normal' }
    ],
    diagnosticHistory: [
      { name: 'Thyroid Disorder', description: 'Hypothyroidism', status: 'active', date: '2018-03-15' }
    ]
  },
  {
    resourceType: 'Patient',
    id: 'e1a48013-a2e3-418b-87e3-0c4ee54f94ab',
    name: [{ use: 'official', family: 'Martinez', given: ['Ashley'] }],
    gender: 'female',
    birthDate: '1995-09-30',
    telecom: [
      { system: 'email', value: 'ashley.martinez@example.com', use: 'home' },
      { system: 'phone', value: '(555) 678-9012', use: 'home' }
    ],
    address: [{ use: 'home', line: ['654 cedar lane'], city: 'lakewood', state: 'CO', postalCode: '80215' }],
    contact: [{ relationship: [{ text: 'Emergency Contact' }], name: { family: 'Martinez', given: ['David'] }, telecom: [{ system: 'phone', value: '(555) 000-1111' }] }],
    vitals: [
      { systolic: 116, diastolic: 74, date: '2023-06-12' },
      { systolic: 114, diastolic: 72, date: '2023-11-18' },
      { systolic: 118, diastolic: 76, date: '2024-03-22' }
    ],
    labResults: [
      { testName: 'Complete Blood Count', value: 'Normal', unit: '', date: '2024-03-22', status: 'normal' }
    ],
    diagnosticHistory: [
      { name: 'Seasonal Allergies', description: 'Allergic rhinitis', status: 'active', date: '2020-04-10' }
    ]
  }
];

// API Service
export const apiService = {
  getAllPatientsList: async () => {
    try {
      const response = await apiClient.get('/');
      return response.data;
    } catch (error) {
      console.warn('Failed to fetch from API, using sample data:', error);
      return {
        entry: getSamplePatientsData().map(patient => ({
          resource: patient
        }))
      };
    }
  },

  getAllPatients: async () => {
    try {
      const response = await apiClient.get('/');
      return response.data;
    } catch (error) {
      console.warn('Failed to fetch from API, using sample data:', error);
      return {
        entry: getSamplePatientsData().map(patient => ({
          resource: patient
        }))
      };
    }
  },

  getPatientById: async (patientId: string) => {
    try {
      const response = await apiClient.get(`/${patientId}`);
      return response.data;
    } catch (error) {
      console.warn(`Failed to fetch patient ${patientId}, using sample data:`, error);
      const samplePatients = getSamplePatientsData();
      const found = samplePatients.find(p => p.id === patientId);
      return found || samplePatients[0];
    }
  },

  getJessicaTaylor: async () => {
    try {
      const response = await apiClient.get('/');
      const patients = Array.isArray(response.data) ? response.data : response.data.entry || [];
      
      const jessicaPatient = patients.find((patient: any) => {
        const patientResource = patient.resource || patient;
        const name = patientResource.name?.[0];
        if (name) {
          const fullName = `${name.given?.[0] || ''} ${name.family || ''}`.trim();
          return fullName.toLowerCase() === 'jessica taylor';
        }
        return false;
      });

      if (jessicaPatient) {
        return jessicaPatient.resource || jessicaPatient;
      }
      
      console.warn('Jessica Taylor not found in API, using sample data');
      return getSamplePatientsData()[0];
    } catch (error) {
      console.warn('Failed to fetch Jessica Taylor from API, using sample data:', error);
      return getSamplePatientsData()[0];
    }
  },
};

export default apiService;
