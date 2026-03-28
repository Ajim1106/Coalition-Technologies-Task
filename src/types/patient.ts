export interface PatientName {
  use?: string;
  family?: string;
  given?: string[];
  prefix?: string[];
}

export interface ContactPoint {
  system?: string;
  value?: string;
  use?: string;
}

export interface Address {
  use?: string;
  type?: string;
  text?: string;
  line?: string[];
  city?: string;
  district?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface HumanName {
  use?: string;
  family?: string;
  given?: string[];
  prefix?: string[];
  suffix?: string[];
}

export interface CodeableConcept {
  coding?: Coding[];
  text?: string;
}

export interface Coding {
  system?: string;
  code?: string;
  display?: string;
}

export interface Patient {
  resourceType?: string;
  id?: string;
  text?: {
    status?: string;
    div?: string;
  };
  identifier?: Array<{
    system?: string;
    value?: string;
  }>;
  active?: boolean;
  name?: HumanName[];
  telecom?: ContactPoint[];
  gender?: string;
  birthDate?: string;
  address?: Address[];
  maritalStatus?: CodeableConcept;
  contact?: Array<{
    relationship?: CodeableConcept[];
    name?: HumanName;
    telecom?: ContactPoint[];
  }>;
  communication?: Array<{
    language: CodeableConcept;
    preferred?: boolean;
  }>;
  diagnosticHistory?: DiagnosticRecord[];
  diagnosticList?: DiagnosticRecord[];
  labResults?: LabResult[];
  vitals?: BloodPressureReading[];
}

export interface DiagnosticRecord {
  name?: string;
  description?: string;
  status?: string;
  date?: string;
}

export interface LabResult {
  testName?: string;
  value?: string;
  unit?: string;
  date?: string;
  status?: string;
}

export interface BloodPressureReading {
  systolic: number;
  diastolic: number;
  date: string;
  year?: number;
}

export interface ChartDataPoint {
  x: number;
  y: number;
}
