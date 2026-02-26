import { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email?: string;
  address?: string;
  bloodGroup?: string;
  lastVisit: string;
  doctor: string;
  status: string;
  dateOfBirth?: string;
  diagnosis?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualification: string;
  experience: string;
  phone: string;
  email: string;
  consultationFee: string;
  opdTimings?: string;
  availability: string;
  rating?: number;
  patients?: number;
  patientsToday?: number;
  totalPatients?: number;
  appLastActive?: string;
  status?: string;
  department?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: string;
  reason?: string;
  priority?: string;
  department?: string;
  token?: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  audience: string;
  channel: string;
  scheduledTime?: string;
  sentTime?: string;
  status: 'Scheduled' | 'Sent' | 'Delivered' | 'Failed';
}

export interface Payment {
  id: string;
  patientId: string;
  patientName?: string;
  amount: number;
  paymentMode: string;
  date: string;
  status: string;
  invoiceNumber?: string;
  items?: Array<{
    serviceId: number;
    name: string;
    category: string;
    price: number;
    quantity: number;
    total: number;
  }>;
}

export interface MedicalCase {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  diagnosis: string;
  status: string;
  severity: string;
  createdAt: string;
  updatedAt: string;
  updates: CaseUpdate[];
}

export interface CaseUpdate {
  id: string;
  date: string;
  note: string;
  updatedBy: string;
}

export interface Department {
  id: string;
  name: string;
  head?: string;
  doctors?: number;
  patients?: number;
  description?: string;
  icon?: string;
  services?: string[];
  facilities?: string[];
  phone?: string;
  email?: string;
  location?: string;
  operatingHours?: string;
  reviews?: Array<{
    id: string;
    reviewerName: string;
    date: string;
    rating: number;
    comment: string;
  }>;
}

interface AppDataContextType {
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  payments: Payment[];
  cases: MedicalCase[];
  departments: Department[];
  notifications: SystemNotification[];
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  addDoctor: (doctor: Omit<Doctor, 'id'>) => void;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  addPayment: (payment: Omit<Payment, 'id'>) => void;
  addCase: (medicalCase: Omit<MedicalCase, 'id'>) => void;
  addDepartment: (department: Omit<Department, 'id'>) => void;
  addNotification: (notification: Omit<SystemNotification, 'id'>) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  updateDoctor: (id: string, doctor: Partial<Doctor>) => void;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void;
  updateCase: (id: string, medicalCase: Partial<MedicalCase>) => void;
  updateDepartment: (id: string, department: Partial<Department>) => void;
  updateNotification: (id: string, notification: Partial<SystemNotification>) => void;
  deleteDepartment: (id: string) => void;
  deleteNotification: (id: string) => void;
  addCaseUpdate: (caseId: string, update: Omit<CaseUpdate, 'id'>) => void;
  getPatientById: (id: string) => Patient | undefined;
  getDoctorById: (id: string) => Doctor | undefined;
  getCaseById: (id: string) => MedicalCase | undefined;
  getDepartmentById: (id: string) => Department | undefined;
  getCasesByDoctorId: (doctorId: string) => MedicalCase[];
  getCasesByPatientId: (patientId: string) => MedicalCase[];
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

// Initial Data
const initialPatients: Patient[] = [
  { 
    id: 'PT-001', 
    name: 'John Smith', 
    age: 45, 
    gender: 'Male', 
    phone: '+1 234-567-8901',
    email: 'john.smith@email.com',
    bloodGroup: 'O+',
    address: '123 Main St, New York',
    lastVisit: '2024-12-20',
    doctor: 'Dr. Sarah Johnson',
    status: 'active'
  },
  { 
    id: 'PT-002', 
    name: 'Emma Davis', 
    age: 32, 
    gender: 'Female', 
    phone: '+1 234-567-8902',
    email: 'emma.davis@email.com',
    bloodGroup: 'A+',
    address: '456 Oak Ave, Los Angeles',
    lastVisit: '2024-12-18',
    doctor: 'Dr. Michael Chen',
    status: 'active'
  },
  { 
    id: 'PT-003', 
    name: 'Robert Wilson', 
    age: 58, 
    gender: 'Male', 
    phone: '+1 234-567-8903',
    email: 'robert.wilson@email.com',
    bloodGroup: 'B+',
    address: '789 Pine Rd, Chicago',
    lastVisit: '2024-12-15',
    doctor: 'Dr. Priya Patel',
    status: 'active'
  },
  { 
    id: 'PT-004', 
    name: 'Lisa Anderson', 
    age: 29, 
    gender: 'Female', 
    phone: '+1 234-567-8904',
    email: 'lisa.anderson@email.com',
    bloodGroup: 'AB+',
    address: '321 Elm St, Houston',
    lastVisit: '2024-12-19',
    doctor: 'Dr. James Wilson',
    status: 'active'
  },
  { 
    id: 'PT-005', 
    name: 'Michael Brown', 
    age: 41, 
    gender: 'Male', 
    phone: '+1 234-567-8905',
    email: 'michael.brown@email.com',
    bloodGroup: 'O-',
    address: '654 Maple Dr, Phoenix',
    lastVisit: '2024-12-14',
    doctor: 'Dr. Emily Rodriguez',
    status: 'active'
  },
  { 
    id: 'PT-006', 
    name: 'Sarah Martinez', 
    age: 36, 
    gender: 'Female', 
    phone: '+1 234-567-8906',
    email: 'sarah.martinez@email.com',
    bloodGroup: 'A-',
    address: '987 Cedar Ln, Philadelphia',
    lastVisit: '2024-12-21',
    doctor: 'Dr. James Rodriguez',
    status: 'active'
  },
  { 
    id: 'PT-007', 
    name: 'David Thompson', 
    age: 52, 
    gender: 'Male', 
    phone: '+1 234-567-8907',
    email: 'david.thompson@email.com',
    bloodGroup: 'B-',
    address: '147 Birch Way, San Antonio',
    lastVisit: '2024-12-17',
    doctor: 'Dr. Emily White',
    status: 'active'
  },
  { 
    id: 'PT-008', 
    name: 'Jennifer Lee', 
    age: 27, 
    gender: 'Female', 
    phone: '+1 234-567-8908',
    email: 'jennifer.lee@email.com',
    bloodGroup: 'O+',
    address: '258 Spruce St, San Diego',
    lastVisit: '2024-12-16',
    doctor: 'Dr. Robert Kumar',
    status: 'active'
  },
  { 
    id: 'PT-009', 
    name: 'Christopher Garcia', 
    age: 48, 
    gender: 'Male', 
    phone: '+1 234-567-8909',
    email: 'christopher.garcia@email.com',
    bloodGroup: 'AB-',
    address: '369 Walnut Ave, Dallas',
    lastVisit: '2024-12-13',
    doctor: 'Dr. Lisa Thompson',
    status: 'active'
  },
  { 
    id: 'PT-010', 
    name: 'Amanda Taylor', 
    age: 33, 
    gender: 'Female', 
    phone: '+1 234-567-8910',
    email: 'amanda.taylor@email.com',
    bloodGroup: 'A+',
    address: '741 Ash Blvd, San Jose',
    lastVisit: '2024-12-12',
    doctor: 'Dr. David Martinez',
    status: 'active'
  },
  { 
    id: 'PT-011', 
    name: 'Daniel Harris', 
    age: 61, 
    gender: 'Male', 
    phone: '+1 234-567-8911',
    email: 'daniel.harris@email.com',
    bloodGroup: 'O+',
    address: '852 Poplar St, Austin',
    lastVisit: '2024-12-11',
    doctor: 'Dr. Anna Lee',
    status: 'active'
  },
  { 
    id: 'PT-012', 
    name: 'Michelle Clark', 
    age: 39, 
    gender: 'Female', 
    phone: '+1 234-567-8912',
    email: 'michelle.clark@email.com',
    bloodGroup: 'B+',
    address: '963 Willow Rd, Jacksonville',
    lastVisit: '2024-12-10',
    doctor: 'Dr. Mark Anderson',
    status: 'active'
  },
  { 
    id: 'PT-013', 
    name: 'Kevin Lewis', 
    age: 44, 
    gender: 'Male', 
    phone: '+1 234-567-8913',
    email: 'kevin.lewis@email.com',
    bloodGroup: 'AB+',
    address: '159 Hickory Ln, Fort Worth',
    lastVisit: '2024-12-09',
    doctor: 'Dr. Rachel Green',
    status: 'active'
  },
  { 
    id: 'PT-014', 
    name: 'Nancy Walker', 
    age: 55, 
    gender: 'Female', 
    phone: '+1 234-567-8914',
    email: 'nancy.walker@email.com',
    bloodGroup: 'O-',
    address: '357 Sycamore Dr, Columbus',
    lastVisit: '2024-12-08',
    doctor: 'Dr. Kevin Brown',
    status: 'active'
  },
  { 
    id: 'PT-015', 
    name: 'Steven Hall', 
    age: 37, 
    gender: 'Male', 
    phone: '+1 234-567-8915',
    email: 'steven.hall@email.com',
    bloodGroup: 'A-',
    address: '486 Cherry Ct, Charlotte',
    lastVisit: '2024-12-07',
    doctor: 'Dr. Jessica Taylor',
    status: 'active'
  },
  { 
    id: 'PT-016', 
    name: 'Patricia Young', 
    age: 50, 
    gender: 'Female', 
    phone: '+1 234-567-8916',
    email: 'patricia.young@email.com',
    bloodGroup: 'B-',
    address: '159 Magnolia Pl, San Francisco',
    lastVisit: '2024-12-06',
    doctor: 'Dr. William Harris',
    status: 'active'
  },
  { 
    id: 'PT-017', 
    name: 'Brian King', 
    age: 43, 
    gender: 'Male', 
    phone: '+1 234-567-8917',
    email: 'brian.king@email.com',
    bloodGroup: 'O+',
    address: '753 Dogwood Ave, Indianapolis',
    lastVisit: '2024-12-05',
    doctor: 'Dr. Olivia Clark',
    status: 'active'
  },
  { 
    id: 'PT-018', 
    name: 'Carol White', 
    age: 28, 
    gender: 'Female', 
    phone: '+1 234-567-8918',
    email: 'carol.white@email.com',
    bloodGroup: 'AB+',
    address: '951 Redwood Way, Seattle',
    lastVisit: '2024-12-03',
    doctor: 'Dr. Christopher Lewis',
    status: 'active'
  },
  { 
    id: 'PT-019', 
    name: 'Thomas Scott', 
    age: 57, 
    gender: 'Male', 
    phone: '+1 234-567-8919',
    email: 'thomas.scott@email.com',
    bloodGroup: 'B+',
    address: '234 Oak Orchard, San Francisco',
    lastVisit: '2024-12-04',
    doctor: 'Dr. Emily White',
    status: 'active'
  },
  { 
    id: 'PT-020', 
    name: 'Linda Green', 
    age: 42, 
    gender: 'Female', 
    phone: '+1 234-567-8920',
    email: 'linda.green@email.com',
    bloodGroup: 'AB-',
    address: '567 Pine Park, Jacksonville',
    lastVisit: '2024-12-22',
    doctor: 'Dr. Robert Kumar',
    status: 'active'
  }
];

const initialDoctors: Doctor[] = [
  {
    id: 'D-001',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    qualification: 'MD, FACC',
    experience: '15 years',
    phone: '+1 234-567-8901',
    email: 'sarah.johnson@hospital.com',
    opdTimings: 'Mon-Fri: 9 AM - 2 PM',
    consultationFee: '$150',
    availability: 'Available',
    rating: 4.8,
    patients: 450,
    patientsToday: 8,
    totalPatients: 450,
    appLastActive: '2 mins ago',
    status: 'active',
    department: 'Cardiology'
  },
  {
    id: 'D-002',
    name: 'Dr. Michael Chen',
    specialization: 'Orthopedics',
    qualification: 'MD, MS (Ortho)',
    experience: '12 years',
    phone: '+1 234-567-8902',
    email: 'michael.chen@hospital.com',
    opdTimings: 'Mon-Sat: 10 AM - 4 PM',
    consultationFee: '$120',
    availability: 'Available',
    rating: 4.6,
    patients: 380,
    patientsToday: 12,
    totalPatients: 380,
    appLastActive: '5 mins ago',
    status: 'active',
    department: 'Orthopedics'
  },
  {
    id: 'D-003',
    name: 'Dr. Priya Patel',
    specialization: 'Neurology',
    qualification: 'MD, DM (Neurology)',
    experience: '10 years',
    phone: '+1 234-567-8903',
    email: 'priya.patel@hospital.com',
    opdTimings: 'Tue-Sat: 11 AM - 3 PM',
    consultationFee: '$140',
    availability: 'On Leave',
    rating: 4.9,
    patients: 320,
    patientsToday: 5,
    totalPatients: 320,
    appLastActive: '1 hour ago',
    status: 'active',
    department: 'Neurology'
  },
  {
    id: 'D-004',
    name: 'Dr. James Wilson',
    specialization: 'General Medicine',
    qualification: 'MBBS, MD',
    experience: '8 years',
    phone: '+1 234-567-8904',
    email: 'james.wilson@hospital.com',
    opdTimings: 'Mon-Fri: 8 AM - 1 PM',
    consultationFee: '$100',
    availability: 'Available',
    rating: 4.5,
    patients: 520,
    patientsToday: 6,
    totalPatients: 520,
    appLastActive: '10 mins ago',
    status: 'active',
    department: 'General Medicine'
  },
  {
    id: 'D-005',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    qualification: 'MD (Pediatrics)',
    experience: '14 years',
    phone: '+1 234-567-8905',
    email: 'emily.rodriguez@hospital.com',
    opdTimings: 'Mon-Sat: 9 AM - 5 PM',
    consultationFee: '$110',
    availability: 'Available',
    rating: 4.7,
    patients: 610,
    patientsToday: 9,
    totalPatients: 610,
    appLastActive: '3 mins ago',
    status: 'active',
    department: 'Pediatrics'
  },
  {
    id: 'D-006',
    name: 'Dr. James Rodriguez',
    specialization: 'Dermatology',
    qualification: 'MD (Dermatology)',
    experience: '11 years',
    phone: '+1 234-567-8906',
    email: 'james.rodriguez@hospital.com',
    opdTimings: 'Mon-Fri: 10 AM - 3 PM',
    consultationFee: '$115',
    availability: 'Available',
    rating: 4.6,
    patients: 340,
    patientsToday: 7,
    totalPatients: 340,
    appLastActive: '7 mins ago',
    status: 'active',
    department: 'Dermatology'
  },
  {
    id: 'D-007',
    name: 'Dr. Emily White',
    specialization: 'Gynecology',
    qualification: 'MD (Obstetrics & Gynecology)',
    experience: '16 years',
    phone: '+1 234-567-8907',
    email: 'emily.white@hospital.com',
    opdTimings: 'Tue-Sat: 9 AM - 4 PM',
    consultationFee: '$125',
    availability: 'Available',
    rating: 4.8,
    patients: 470,
    patientsToday: 10,
    totalPatients: 470,
    appLastActive: '4 mins ago',
    status: 'active',
    department: 'Gynecology'
  },
  {
    id: 'D-008',
    name: 'Dr. Robert Kumar',
    specialization: 'ENT',
    qualification: 'MD (ENT)',
    experience: '9 years',
    phone: '+1 234-567-8908',
    email: 'robert.kumar@hospital.com',
    opdTimings: 'Mon-Sat: 11 AM - 5 PM',
    consultationFee: '$105',
    availability: 'Available',
    rating: 4.5,
    patients: 290,
    patientsToday: 8,
    totalPatients: 290,
    appLastActive: '12 mins ago',
    status: 'active',
    department: 'ENT'
  },
  {
    id: 'D-009',
    name: 'Dr. Lisa Thompson',
    specialization: 'Ophthalmology',
    qualification: 'MD (Ophthalmology)',
    experience: '13 years',
    phone: '+1 234-567-8909',
    email: 'lisa.thompson@hospital.com',
    opdTimings: 'Mon-Fri: 8 AM - 2 PM',
    consultationFee: '$130',
    availability: 'Available',
    rating: 4.7,
    patients: 360,
    patientsToday: 9,
    totalPatients: 360,
    appLastActive: '6 mins ago',
    status: 'active',
    department: 'Ophthalmology'
  },
  {
    id: 'D-010',
    name: 'Dr. David Martinez',
    specialization: 'Psychiatry',
    qualification: 'MD (Psychiatry)',
    experience: '18 years',
    phone: '+1 234-567-8910',
    email: 'david.martinez@hospital.com',
    opdTimings: 'Tue-Sat: 10 AM - 6 PM',
    consultationFee: '$160',
    availability: 'Busy',
    rating: 4.9,
    patients: 400,
    patientsToday: 11,
    totalPatients: 400,
    appLastActive: '1 mins ago',
    status: 'active',
    department: 'Psychiatry'
  },
  {
    id: 'D-011',
    name: 'Dr. Anna Lee',
    specialization: 'Endocrinology',
    qualification: 'MD, DM (Endo)',
    experience: '14 years',
    phone: '+1 234-567-8911',
    email: 'anna.lee@hospital.com',
    opdTimings: 'Mon-Fri: 9 AM - 3 PM',
    consultationFee: '$140',
    availability: 'Available',
    rating: 4.7,
    patients: 310,
    patientsToday: 6,
    totalPatients: 310,
    appLastActive: '9 mins ago',
    status: 'active',
    department: 'Endocrinology'
  },
  {
    id: 'D-012',
    name: 'Dr. Mark Anderson',
    specialization: 'Urology',
    qualification: 'MD, MCh (Urology)',
    experience: '12 years',
    phone: '+1 234-567-8912',
    email: 'mark.anderson@hospital.com',
    opdTimings: 'Mon-Sat: 10 AM - 4 PM',
    consultationFee: '$135',
    availability: 'Available',
    rating: 4.6,
    patients: 270,
    patientsToday: 7,
    totalPatients: 270,
    appLastActive: '15 mins ago',
    status: 'active',
    department: 'Urology'
  },
  {
    id: 'D-013',
    name: 'Dr. Rachel Green',
    specialization: 'Gastroenterology',
    qualification: 'MD, DM (Gastro)',
    experience: '11 years',
    phone: '+1 234-567-8913',
    email: 'rachel.green@hospital.com',
    opdTimings: 'Tue-Sat: 11 AM - 5 PM',
    consultationFee: '$145',
    availability: 'Offline',
    rating: 4.8,
    patients: 350,
    patientsToday: 0,
    totalPatients: 350,
    appLastActive: '3 hours ago',
    status: 'active',
    department: 'Gastroenterology'
  },
  {
    id: 'D-014',
    name: 'Dr. Kevin Brown',
    specialization: 'Rheumatology',
    qualification: 'MD, DM (Rheum)',
    experience: '9 years',
    phone: '+1 234-567-8914',
    email: 'kevin.brown@hospital.com',
    opdTimings: 'Mon-Fri: 11 AM - 4 PM',
    consultationFee: '$135',
    availability: 'Offline',
    rating: 4.5,
    patients: 280,
    patientsToday: 0,
    totalPatients: 280,
    appLastActive: '2 hours ago',
    status: 'active',
    department: 'Rheumatology'
  },
  {
    id: 'D-015',
    name: 'Dr. Jessica Taylor',
    specialization: 'Pulmonology',
    qualification: 'MD, DM (Pulmo)',
    experience: '13 years',
    phone: '+1 234-567-8915',
    email: 'jessica.taylor@hospital.com',
    opdTimings: 'Mon-Sat: 9 AM - 3 PM',
    consultationFee: '$145',
    availability: 'Available',
    rating: 4.7,
    patients: 420,
    patientsToday: 8,
    totalPatients: 420,
    appLastActive: '5 mins ago',
    status: 'active',
    department: 'Pulmonology'
  },
  {
    id: 'D-016',
    name: 'Dr. William Harris',
    specialization: 'Nephrology',
    qualification: 'MD, DM (Nephro)',
    experience: '15 years',
    phone: '+1 234-567-8916',
    email: 'william.harris@hospital.com',
    opdTimings: 'Tue-Sat: 10 AM - 4 PM',
    consultationFee: '$150',
    availability: 'Available',
    rating: 4.8,
    patients: 380,
    patientsToday: 9,
    totalPatients: 380,
    appLastActive: '11 mins ago',
    status: 'active',
    department: 'Nephrology'
  },
  {
    id: 'D-017',
    name: 'Dr. Olivia Clark',
    specialization: 'Hematology',
    qualification: 'MD, DM (Hemato)',
    experience: '10 years',
    phone: '+1 234-567-8917',
    email: 'olivia.clark@hospital.com',
    opdTimings: 'Mon-Fri: 9 AM - 2 PM',
    consultationFee: '$155',
    availability: 'Busy',
    rating: 4.9,
    patients: 330,
    patientsToday: 6,
    totalPatients: 330,
    appLastActive: '3 mins ago',
    status: 'active',
    department: 'Hematology'
  },
  {
    id: 'D-018',
    name: 'Dr. Christopher Lewis',
    specialization: 'Oncology',
    qualification: 'MD, DM (Onco)',
    experience: '17 years',
    phone: '+1 234-567-8918',
    email: 'christopher.lewis@hospital.com',
    opdTimings: 'Mon-Sat: 10 AM - 5 PM',
    consultationFee: '$180',
    availability: 'Available',
    rating: 4.9,
    patients: 510,
    patientsToday: 12,
    totalPatients: 510,
    appLastActive: '8 mins ago',
    status: 'active',
    department: 'Oncology'
  },
  {
    id: 'D-019',
    name: 'Dr. Sophia Walker',
    specialization: 'Radiology',
    qualification: 'MD (Radiology)',
    experience: '11 years',
    phone: '+1 234-567-8919',
    email: 'sophia.walker@hospital.com',
    opdTimings: 'Tue-Sat: 8 AM - 2 PM',
    consultationFee: '$140',
    availability: 'Available',
    rating: 4.6,
    patients: 290,
    patientsToday: 7,
    totalPatients: 290,
    appLastActive: '14 mins ago',
    status: 'active',
    department: 'Radiology'
  },
  {
    id: 'D-020',
    name: 'Dr. Daniel Scott',
    specialization: 'Anesthesiology',
    qualification: 'MD (Anesthesia)',
    experience: '12 years',
    phone: '+1 234-567-8920',
    email: 'daniel.scott@hospital.com',
    opdTimings: 'Mon-Fri: 7 AM - 3 PM',
    consultationFee: '$130',
    availability: 'Available',
    rating: 4.7,
    patients: 270,
    patientsToday: 5,
    totalPatients: 270,
    appLastActive: '18 mins ago',
    status: 'active',
    department: 'Anesthesiology'
  }
];

const initialNotifications: SystemNotification[] = [
  {
    id: 'NTF-001',
    title: 'Appointment Confirmed',
    message: 'John Smith has an appointment with Dr. Sarah Johnson on 2025-02-01 at 11:00 AM',
    audience: 'Doctors',
    channel: 'Email',
    sentTime: '2025-01-31 09:15 AM',
    status: 'Sent'
  },
  {
    id: 'NTF-002',
    title: 'Lab Report Ready',
    message: 'CBC report for Patient PT-004 (Lisa Anderson) is ready for download.',
    audience: 'Patients',
    channel: 'Push',
    scheduledTime: '2025-02-01 08:00 AM',
    status: 'Scheduled'
  },
  {
    id: 'NTF-003',
    title: 'Payment Overdue',
    message: 'Invoice INV-007 for Robert Wilson is overdue by 2 days.',
    audience: 'Accounting',
    channel: 'SMS',
    sentTime: '2025-01-30 04:22 PM',
    status: 'Delivered'
  },
];

const initialAppointments: Appointment[] = [
  { id: 'APT-001', patientId: 'PT-001', patientName: 'John Smith', doctorId: 'D-001', doctorName: 'Dr. Sarah Johnson', date: '2024-12-20', time: '10:00 AM', type: 'Follow-up', status: 'Scheduled', reason: 'Cardiac check-up' },
  { id: 'APT-002', patientId: 'PT-002', patientName: 'Emma Davis', doctorId: 'D-002', doctorName: 'Dr. Michael Chen', date: '2024-12-20', time: '11:30 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Knee pain' },
  { id: 'APT-003', patientId: 'PT-003', patientName: 'Robert Wilson', doctorId: 'D-003', doctorName: 'Dr. Priya Patel', date: '2024-12-21', time: '09:00 AM', type: 'Follow-up', status: 'Scheduled', reason: 'Migraine follow-up' },
  { id: 'APT-004', patientId: 'PT-004', patientName: 'Lisa Anderson', doctorId: 'D-004', doctorName: 'Dr. James Wilson', date: '2024-12-21', time: '10:30 AM', type: 'New Consultation', status: 'Scheduled', reason: 'General checkup' },
  { id: 'APT-005', patientId: 'PT-005', patientName: 'Michael Brown', doctorId: 'D-005', doctorName: 'Dr. Emily Rodriguez', date: '2024-12-21', time: '02:00 PM', type: 'Follow-up', status: 'Completed', reason: 'Vaccination' },
  { id: 'APT-006', patientId: 'PT-006', patientName: 'Sarah Martinez', doctorId: 'D-006', doctorName: 'Dr. James Rodriguez', date: '2024-12-22', time: '11:00 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Skin rash' },
  { id: 'APT-007', patientId: 'PT-007', patientName: 'David Thompson', doctorId: 'D-007', doctorName: 'Dr. Emily White', date: '2024-12-22', time: '01:30 PM', type: 'Follow-up', status: 'Scheduled', reason: 'Prenatal checkup' },
  { id: 'APT-008', patientId: 'PT-008', patientName: 'Jennifer Lee', doctorId: 'D-008', doctorName: 'Dr. Robert Kumar', date: '2024-12-22', time: '03:00 PM', type: 'New Consultation', status: 'Scheduled', reason: 'Ear infection' },
  { id: 'APT-009', patientId: 'PT-009', patientName: 'Christopher Garcia', doctorId: 'D-009', doctorName: 'Dr. Lisa Thompson', date: '2024-12-23', time: '09:30 AM', type: 'Follow-up', status: 'Scheduled', reason: 'Vision test' },
  { id: 'APT-010', patientId: 'PT-010', patientName: 'Amanda Taylor', doctorId: 'D-010', doctorName: 'Dr. David Martinez', date: '2024-12-23', time: '11:00 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Anxiety counseling' },
  { id: 'APT-011', patientId: 'PT-011', patientName: 'Daniel Harris', doctorId: 'D-011', doctorName: 'Dr. Anna Lee', date: '2024-12-23', time: '02:30 PM', type: 'Follow-up', status: 'Completed', reason: 'Diabetes management' },
  { id: 'APT-012', patientId: 'PT-012', patientName: 'Michelle Clark', doctorId: 'D-012', doctorName: 'Dr. Mark Anderson', date: '2024-12-24', time: '10:00 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Urinary issues' },
  { id: 'APT-013', patientId: 'PT-013', patientName: 'Kevin Lewis', doctorId: 'D-013', doctorName: 'Dr. Rachel Green', date: '2024-12-24', time: '11:30 AM', type: 'Follow-up', status: 'Cancelled', reason: 'Digestive problems' },
  { id: 'APT-014', patientId: 'PT-014', patientName: 'Nancy Walker', doctorId: 'D-014', doctorName: 'Dr. Kevin Brown', date: '2024-12-24', time: '01:00 PM', type: 'New Consultation', status: 'Scheduled', reason: 'Joint pain' },
  { id: 'APT-015', patientId: 'PT-015', patientName: 'Steven Hall', doctorId: 'D-015', doctorName: 'Dr. Jessica Taylor', date: '2024-12-25', time: '09:00 AM', type: 'Follow-up', status: 'Scheduled', reason: 'Asthma check' },
  { id: 'APT-016', patientId: 'PT-016', patientName: 'Patricia Young', doctorId: 'D-016', doctorName: 'Dr. William Harris', date: '2024-12-25', time: '10:30 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Kidney function test' },
  { id: 'APT-017', patientId: 'PT-017', patientName: 'Brian King', doctorId: 'D-017', doctorName: 'Dr. Olivia Clark', date: '2024-12-25', time: '02:00 PM', type: 'Follow-up', status: 'Scheduled', reason: 'Blood test results' },
  { id: 'APT-018', patientId: 'PT-018', patientName: 'Carol White', doctorId: 'D-018', doctorName: 'Dr. Christopher Lewis', date: '2024-12-26', time: '09:00 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Cancer screening' },
  { id: 'APT-019', patientId: 'PT-019', patientName: 'Thomas Scott', doctorId: 'D-019', doctorName: 'Dr. Sophia Walker', date: '2024-12-26', time: '10:30 AM', type: 'Follow-up', status: 'Scheduled', reason: 'X-ray review' },
  { id: 'APT-020', patientId: 'PT-020', patientName: 'Linda Green', doctorId: 'D-020', doctorName: 'Dr. Daniel Scott', date: '2024-12-26', time: '11:00 AM', type: 'New Consultation', status: 'Scheduled', reason: 'Pre-surgery consultation' }
];

const initialPayments: Payment[] = [
  { id: 'PAY-001', patientId: 'PT-001', patientName: 'John Smith', amount: 150, paymentMode: 'Credit Card', date: '2024-12-20', status: 'Completed', invoiceNumber: 'INV-001' },
  { id: 'PAY-002', patientId: 'PT-002', patientName: 'Emma Davis', amount: 120, paymentMode: 'Cash', date: '2024-12-20', status: 'Completed', invoiceNumber: 'INV-002' },
  { id: 'PAY-003', patientId: 'PT-003', patientName: 'Robert Wilson', amount: 140, paymentMode: 'UPI', date: '2024-12-21', status: 'Completed', invoiceNumber: 'INV-003' },
  { id: 'PAY-004', patientId: 'PT-004', patientName: 'Lisa Anderson', amount: 100, paymentMode: 'Debit Card', date: '2024-12-21', status: 'Completed', invoiceNumber: 'INV-004' },
  { id: 'PAY-005', patientId: 'PT-005', patientName: 'Michael Brown', amount: 110, paymentMode: 'Credit Card', date: '2024-12-21', status: 'Pending', invoiceNumber: 'INV-005' }
];

const initialCases: MedicalCase[] = [
  {
    id: 'CASE-001',
    patientId: 'PT-001',
    patientName: 'John Smith',
    doctorId: 'D-001',
    doctorName: 'Dr. Sarah Johnson',
    diagnosis: 'Hypertension',
    status: 'Active',
    severity: 'Moderate',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-20',
    updates: [
      { id: 'CU-001', date: '2024-12-20', note: 'Patient responding well to medication', updatedBy: 'Dr. Sarah Johnson' }
    ]
  },
  {
    id: 'CASE-002',
    patientId: 'PT-002',
    patientName: 'Emma Davis',
    doctorId: 'D-002',
    doctorName: 'Dr. Michael Chen',
    diagnosis: 'ACL Tear',
    status: 'Active',
    severity: 'High',
    createdAt: '2024-12-10',
    updatedAt: '2024-12-20',
    updates: [
      { id: 'CU-001', date: '2024-12-20', note: 'Surgery scheduled for next week', updatedBy: 'Dr. Michael Chen' }
    ]
  }
];

const initialDepartments: Department[] = [
  {
    id: 'DEPT-001',
    name: 'Cardiology',
    description: 'Specialized in heart and cardiovascular system treatments.',
    icon: 'heart',
    head: 'Dr. Sarah Johnson',
    doctors: 8,
    patients: 450,
    services: ['ECG', 'Echocardiogram', 'Cardiac Catheterization', 'Angioplasty'],
    facilities: ['24/7 Emergency Care', 'Advanced Cardiac Monitoring', 'Post-operative ICU'],
    phone: '+1 234-567-8901',
    email: 'cardiology@hospital.com',
    location: 'Building A, 2nd Floor',
    operatingHours: '24/7',
    reviews: [
      {
        id: 'REV-001',
        reviewerName: 'John Smith',
        date: '2024-12-20',
        rating: 5,
        comment: 'Excellent care and professional staff.'
      },
      {
        id: 'REV-002',
        reviewerName: 'Emma Davis',
        date: '2024-12-18',
        rating: 4,
        comment: 'Very thorough examination and treatment.'
      }
    ]
  },
  {
    id: 'DEPT-002',
    name: 'Orthopedics',
    description: 'Expert care for bone, joint, and muscle conditions.',
    icon: 'bone',
    head: 'Dr. Michael Chen',
    doctors: 6,
    patients: 380,
    services: ['Joint Replacement', 'Sports Medicine', 'Fracture Care', 'Arthroscopy'],
    facilities: ['Advanced X-Ray', 'MRI Scanner', 'Physical Therapy Center'],
    phone: '+1 234-567-8902',
    email: 'orthopedics@hospital.com',
    location: 'Building B, 3rd Floor',
    operatingHours: 'Mon-Sat: 9 AM - 6 PM',
    reviews: [
      {
        id: 'REV-003',
        reviewerName: 'Robert Wilson',
        date: '2024-12-15',
        rating: 5,
        comment: 'Outstanding treatment for my knee injury.'
      },
      {
        id: 'REV-004',
        reviewerName: 'Lisa Anderson',
        date: '2024-12-19',
        rating: 4,
        comment: 'Great doctors and modern facilities.'
      }
    ]
  },
  {
    id: 'DEPT-003',
    name: 'Neurology',
    description: 'Comprehensive care for nervous system disorders.',
    icon: 'brain',
    head: 'Dr. Priya Patel',
    doctors: 5,
    patients: 320,
    services: ['EEG', 'EMG', 'Stroke Care', 'Epilepsy Management'],
    facilities: ['Neuroimaging Lab', 'Sleep Study Center', 'Neurosurgery Suite'],
    phone: '+1 234-567-8903',
    email: 'neurology@hospital.com',
    location: 'Building C, 4th Floor',
    operatingHours: 'Mon-Fri: 8 AM - 5 PM',
    reviews: [
      {
        id: 'REV-005',
        reviewerName: 'Michael Brown',
        date: '2024-12-14',
        rating: 5,
        comment: 'Highly skilled neurologists.'
      },
      {
        id: 'REV-006',
        reviewerName: 'Sarah Martinez',
        date: '2024-12-21',
        rating: 5,
        comment: 'Excellent migraine treatment.'
      }
    ]
  },
  {
    id: 'DEPT-004',
    name: 'Pediatrics',
    description: 'Dedicated healthcare for infants, children, and adolescents.',
    icon: 'baby',
    head: 'Dr. Emily Rodriguez',
    doctors: 10,
    patients: 610,
    services: ['Vaccination', 'Growth Monitoring', 'Pediatric Surgery', 'Neonatal Care'],
    facilities: ['NICU', 'Pediatric ICU', 'Play Therapy Room'],
    phone: '+1 234-567-8905',
    email: 'pediatrics@hospital.com',
    location: 'Building D, 1st Floor',
    operatingHours: '24/7',
    reviews: [
      {
        id: 'REV-007',
        reviewerName: 'David Thompson',
        date: '2024-12-17',
        rating: 5,
        comment: 'Child-friendly environment and caring staff.'
      },
      {
        id: 'REV-008',
        reviewerName: 'Jennifer Lee',
        date: '2024-12-16',
        rating: 4,
        comment: 'Great pediatricians, my kids love them.'
      }
    ]
  },
  {
    id: 'DEPT-005',
    name: 'Dermatology',
    description: 'Treatment of skin, hair, and nail conditions.',
    icon: 'droplet',
    head: 'Dr. James Rodriguez',
    doctors: 4,
    patients: 340,
    services: ['Acne Treatment', 'Skin Cancer Screening', 'Laser Therapy', 'Cosmetic Procedures'],
    facilities: ['Dermatology Lab', 'Laser Treatment Room', 'Biopsy Suite'],
    phone: '+1 234-567-8906',
    email: 'dermatology@hospital.com',
    location: 'Building E, 2nd Floor',
    operatingHours: 'Mon-Fri: 9 AM - 5 PM',
    reviews: [
      {
        id: 'REV-009',
        reviewerName: 'Christopher Garcia',
        date: '2024-12-13',
        rating: 5,
        comment: 'Cleared my skin issues completely.'
      },
      {
        id: 'REV-010',
        reviewerName: 'Amanda Taylor',
        date: '2024-12-12',
        rating: 4,
        comment: 'Professional and effective treatment.'
      }
    ]
  },
  {
    id: 'DEPT-006',
    name: 'General Medicine',
    description: 'Primary care and general health consultations.',
    icon: 'stethoscope',
    head: 'Dr. James Wilson',
    doctors: 12,
    patients: 520,
    services: ['Health Checkups', 'Chronic Disease Management', 'Preventive Care', 'Vaccinations'],
    facilities: ['Outpatient Clinic', 'Diagnostic Lab', 'Pharmacy'],
    phone: '+1 234-567-8904',
    email: 'generalmed@hospital.com',
    location: 'Building A, 1st Floor',
    operatingHours: 'Mon-Sat: 8 AM - 8 PM',
    reviews: [
      {
        id: 'REV-011',
        reviewerName: 'Daniel Harris',
        date: '2024-12-11',
        rating: 5,
        comment: 'Comprehensive health assessment.'
      },
      {
        id: 'REV-012',
        reviewerName: 'Michelle Clark',
        date: '2024-12-10',
        rating: 4,
        comment: 'Friendly doctors and quick service.'
      }
    ]
  },
  {
    id: 'DEPT-007',
    name: 'Gynecology',
    description: "Women's health and reproductive system care.",
    icon: 'user',
    head: 'Dr. Emily White',
    doctors: 7,
    patients: 470,
    services: ['Prenatal Care', 'Family Planning', 'Menopause Management', 'Gynecological Surgery'],
    facilities: ['Obstetrics Ward', 'Labor & Delivery', 'Ultrasound Room'],
    phone: '+1 234-567-8907',
    email: 'gynecology@hospital.com',
    location: 'Building F, 3rd Floor',
    operatingHours: '24/7',
    reviews: [
      {
        id: 'REV-013',
        reviewerName: 'Kevin Lewis',
        date: '2024-12-09',
        rating: 5,
        comment: 'Excellent prenatal care for my wife.'
      },
      {
        id: 'REV-014',
        reviewerName: 'Nancy Walker',
        date: '2024-12-08',
        rating: 5,
        comment: 'Compassionate and knowledgeable doctors.'
      }
    ]
  },
  {
    id: 'DEPT-008',
    name: 'ENT',
    description: 'Ear, Nose, and Throat specialist care.',
    icon: 'ear',
    head: 'Dr. Robert Kumar',
    doctors: 5,
    patients: 290,
    services: ['Hearing Tests', 'Sinus Surgery', 'Throat Procedures', 'Voice Therapy'],
    facilities: ['Audiology Lab', 'Endoscopy Suite', 'Speech Therapy Center'],
    phone: '+1 234-567-8908',
    email: 'ent@hospital.com',
    location: 'Building G, 2nd Floor',
    operatingHours: 'Mon-Sat: 9 AM - 5 PM',
    reviews: [
      {
        id: 'REV-015',
        reviewerName: 'Steven Hall',
        date: '2024-12-06',
        rating: 5,
        comment: 'Very professional and helpful.'
      },
      {
        id: 'REV-016',
        reviewerName: 'Patricia Young',
        date: '2024-12-20',
        rating: 4,
        comment: 'Good service, but long wait times.'
      }
    ]
  },
  {
    id: 'DEPT-009',
    name: 'Ophthalmology',
    description: 'Specialized in eye diseases and conditions.',
    icon: 'eye',
    head: 'Dr. Lisa Thompson',
    doctors: 6,
    patients: 360,
    services: ['Eye Exams', 'Cataract Surgery', 'LASIK', 'Glaucoma Treatment'],
    facilities: ['Optical Shop', 'Laser Suite', 'Eye Surgery Center'],
    phone: '+1 234-567-8909',
    email: 'ophthalmology@hospital.com',
    location: 'Building H, 1st Floor',
    operatingHours: 'Mon-Fri: 8 AM - 6 PM',
    reviews: [
      {
        id: 'REV-017',
        reviewerName: 'Brian King',
        date: '2024-12-05',
        rating: 5,
        comment: 'Restored my vision after cataract surgery.'
      },
      {
        id: 'REV-018',
        reviewerName: 'Carol White',
        date: '2024-12-03',
        rating: 5,
        comment: 'Best eye care in town.'
      }
    ]
  },
  {
    id: 'DEPT-010',
    name: 'Psychiatry',
    description: 'Mental health and behavioral disorder treatment.',
    icon: 'brain',
    head: 'Dr. David Martinez',
    doctors: 8,
    patients: 400,
    services: ['Counseling', 'Therapy Sessions', 'Psychiatric Evaluation', 'Crisis Intervention'],
    facilities: ['Private Consultation Rooms', 'Group Therapy Hall', 'Relaxation Center'],
    phone: '+1 234-567-8910',
    email: 'psychiatry@hospital.com',
    location: 'Building I, 4th Floor',
    operatingHours: 'Mon-Sat: 9 AM - 7 PM',
    reviews: [
      {
        id: 'REV-019',
        reviewerName: 'Thomas Scott',
        date: '2024-12-04',
        rating: 5,
        comment: 'Very professional and knowledgeable.'
      },
      {
        id: 'REV-020',
        reviewerName: 'Linda Green',
        date: '2024-12-22',
        rating: 4,
        comment: 'Good service, but a bit crowded.'
      }
    ]
  }
];

// Provider Component
export function AppDataProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [cases, setCases] = useState<MedicalCase[]>(initialCases);
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [notifications, setNotifications] = useState<SystemNotification[]>(initialNotifications);

  const addPatient = (patient: Omit<Patient, 'id'>) => {
    setPatients(prevPatients => {
      const newId = `PT-${String(prevPatients.length + 1).padStart(3, '0')}`;
      return [...prevPatients, { ...patient, id: newId }];
    });
  };

  const addDoctor = (doctor: Omit<Doctor, 'id'>) => {
    setDoctors(prevDoctors => {
      const newId = `D-${String(prevDoctors.length + 1).padStart(3, '0')}`;
      return [...prevDoctors, { ...doctor, id: newId }];
    });
  };

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    setAppointments(prevAppointments => {
      const newId = `APT-${String(prevAppointments.length + 1).padStart(3, '0')}`;
      return [...prevAppointments, { ...appointment, id: newId }];
    });
  };

  const addPayment = (payment: Omit<Payment, 'id'>) => {
    setPayments(prevPayments => {
      const newId = `PAY-${String(prevPayments.length + 1).padStart(3, '0')}`;
      return [...prevPayments, { ...payment, id: newId }];
    });
  };

  const addCase = (medicalCase: Omit<MedicalCase, 'id'>) => {
    setCases(prevCases => {
      const newId = `CASE-${String(prevCases.length + 1).padStart(3, '0')}`;
      return [...prevCases, { ...medicalCase, id: newId }];
    });
  };

  const addDepartment = (department: Omit<Department, 'id'>) => {
    setDepartments(prevDepartments => {
      const newId = `DEPT-${String(prevDepartments.length + 1).padStart(3, '0')}`;
      return [...prevDepartments, { ...department, id: newId }];
    });
  };

  const addNotification = (notification: Omit<SystemNotification, 'id'>) => {
    setNotifications(prev => {
      const newId = `NTF-${String(prev.length + 1).padStart(3, '0')}`;
      return [...prev, { ...notification, id: newId }];
    });
  };

  const updateNotification = (id: string, notification: Partial<SystemNotification>) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, ...notification } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const updatePatient = (id: string, patient: Partial<Patient>) => {
    setPatients(prevPatients => 
      prevPatients.map(p => p.id === id ? { ...p, ...patient } : p)
    );
  };

  const updateDoctor = (id: string, doctor: Partial<Doctor>) => {
    setDoctors(prevDoctors => 
      prevDoctors.map(d => d.id === id ? { ...d, ...doctor } : d)
    );
  };

  const updateAppointment = (id: string, updatedAppointment: Partial<Appointment>) => {
    setAppointments(prevAppointments => 
      prevAppointments.map(a => a.id === id ? { ...a, ...updatedAppointment } : a)
    );
  };

  const updateCase = (id: string, medicalCase: Partial<MedicalCase>) => {
    setCases(prevCases => 
      prevCases.map(c => c.id === id ? { ...c, ...medicalCase, updatedAt: new Date().toISOString() } : c)
    );
  };

  const updateDepartment = (id: string, department: Partial<Department>) => {
    setDepartments(prevDepartments => 
      prevDepartments.map(d => d.id === id ? { ...d, ...department } : d)
    );
  };

  const deleteDepartment = (id: string) => {
    setDepartments(prevDepartments => 
      prevDepartments.filter(d => d.id !== id)
    );
  };

  const addCaseUpdate = (caseId: string, update: Omit<CaseUpdate, 'id'>) => {
    setCases(prevCases => 
      prevCases.map(c => 
        c.id === caseId 
          ? { ...c, updates: [...c.updates, { ...update, id: `CU-${String(c.updates.length + 1).padStart(3, '0')}` }] } 
          : c
      )
    );
  };

  const getPatientById = (id: string) => patients.find(p => p.id === id);
  const getDoctorById = (id: string) => doctors.find(d => d.id === id);
  const getCaseById = (id: string) => cases.find(c => c.id === id);
  const getDepartmentById = (id: string) => departments.find(d => d.id === id);
  const getCasesByDoctorId = (doctorId: string) => cases.filter(c => c.doctorId === doctorId);
  const getCasesByPatientId = (patientId: string) => cases.filter(c => c.patientId === patientId);
  const getNotificationById = (id: string) => notifications.find(n => n.id === id);

  return (
    <AppDataContext.Provider value={{
      patients,
      doctors,
      appointments,
      payments,
      cases,
      departments,
      notifications,
      addPatient,
      addDoctor,
      addAppointment,
      addPayment,
      addCase,
      addDepartment,
      addNotification,
      updateNotification,
      deleteNotification,
      updatePatient,
      updateDoctor,
      updateAppointment,
      updateCase,
      updateDepartment,
      deleteDepartment,
      addCaseUpdate,
      getPatientById,
      getDoctorById,
      getCaseById,
      getDepartmentById,
      getNotificationById,
      getCasesByDoctorId,
      getCasesByPatientId,
    }}>
      {children}
    </AppDataContext.Provider>
  );
}

// Custom Hook
export function useAppData() {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return context;
}