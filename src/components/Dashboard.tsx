import { useState } from 'react';
import Sidebar from './Sidebar';
import DashboardHome from './DashboardHome';
import PatientList from './PatientList';
import PatientRegistration from './PatientRegistration';
import PatientProfile from './PatientProfile';
import PatientProfileDeep from './PatientProfileDeep';
import AppointmentManagement from './AppointmentManagement';
import AppointmentCreation from './AppointmentCreation';
import AppointmentCalendar from './AppointmentCalendar';
import AppointmentCalendarNew from './AppointmentCalendarNew';
import AppointmentList from './AppointmentList';
import AppointmentListNew from './AppointmentListNew';
import DoctorDirectory from './DoctorDirectory';
import DoctorList from './DoctorList';
import DoctorListNew from './DoctorListNew';
import DoctorManagementEnhanced from './DoctorManagementEnhanced';
import DoctorRegistration from './DoctorRegistration';
import DoctorRegistrationNew from './DoctorRegistrationNew';
import DoctorDetailView from './DoctorDetailView';
import DepartmentList from './DepartmentList';
import DepartmentCreation from './DepartmentCreation';
import DepartmentView from './DepartmentView';
import Departments from './Departments';
import CheckInQueue from './CheckInQueue';
import BillingPayments from './BillingPayments';
import LabCoordination from './LabCoordination';
import NotificationsView from './NotificationsView';
import ReportsAnalytics from './ReportsAnalytics';
import UserSettings from './UserSettings';
import CaseList from './CaseList';
import CreateCase from './CreateCase';
import CaseDetails from './CaseDetails';

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardHome 
          onAddPatient={() => setCurrentView('add-patient')}
          onViewDoctors={() => setCurrentView('doctors')}
          onViewDoctor={(id) => {
            setSelectedDoctorId(id);
            setCurrentView('doctor-detail');
          }}
          onViewPatient={(id) => {
            setSelectedPatientId(id);
            setCurrentView('patient-profile-deep');
          }}
        />;
      case 'patients':
        return <PatientList 
          onViewProfile={(id) => {
            setSelectedPatientId(id);
            setCurrentView('patient-profile-deep');
          }}
          onAddPatient={() => setCurrentView('add-patient')}
        />;
      case 'add-patient':
        return <PatientRegistration onComplete={() => setCurrentView('patients')} />;
      case 'patient-profile':
        return <PatientProfile patientId={selectedPatientId} onBack={() => setCurrentView('patients')} />;
      case 'patient-profile-deep':
        return <PatientProfileDeep 
          patientId={selectedPatientId} 
          onBack={() => setCurrentView('patients')}
          onGenerateBill={() => setCurrentView('billing')}
          onBookAppointment={() => setCurrentView('create-appointment')}
        />;
      case 'appointments':
        return <AppointmentListNew 
          onCreateNew={() => setCurrentView('create-appointment')}
          onViewCalendar={() => setCurrentView('appointment-calendar')}
        />;
      case 'create-appointment':
        return <AppointmentCreation onComplete={() => setCurrentView('appointments')} />;
      case 'appointment-calendar':
        return <AppointmentCalendarNew onCreateNew={() => setCurrentView('create-appointment')} />;
      case 'doctors':
        return <DoctorListNew 
          onAddDoctor={() => setCurrentView('add-doctor')}
          onViewDoctor={(id) => {
            setSelectedDoctorId(id);
            setCurrentView('doctor-detail');
          }}
        />;
      case 'add-doctor':
        return <DoctorRegistrationNew onComplete={() => setCurrentView('doctors')} />;
      case 'doctor-detail':
        return <DoctorDetailView 
          doctorId={selectedDoctorId} 
          onBack={() => setCurrentView('doctors')}
          onViewCase={(id) => {
            setSelectedCaseId(id);
            setCurrentView('case-details');
          }}
          onBookAppointment={() => setCurrentView('create-appointment')}
          onViewSchedule={() => setCurrentView('appointment-calendar')}
        />;
      case 'departments':
        return <Departments 
          onViewDepartment={(id) => {
            setSelectedDepartmentId(id);
            setCurrentView('department-detail');
          }}
          onCreateDepartment={() => setCurrentView('add-department')}
        />;
      case 'add-department':
        return <DepartmentCreation 
          onClose={() => setCurrentView('departments')}
          onSuccess={() => setCurrentView('departments')} 
        />;
      case 'department-detail':
        return <DepartmentView 
          departmentId={selectedDepartmentId || 'DEPT-001'} 
          onBack={() => setCurrentView('departments')}
          onEdit={() => setCurrentView('add-department')}
        />;
      case 'checkin':
        return <CheckInQueue />;
      case 'billing':
        return <BillingPayments />;
      case 'lab':
        return <LabCoordination />;
      case 'notifications':
        return <NotificationsView />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'settings':
        return <UserSettings onLogout={onLogout} />;
      case 'cases':
        return <CaseList 
          onCreateCase={() => setCurrentView('create-case')}
          onViewCase={(id) => {
            setSelectedCaseId(id);
            setCurrentView('case-details');
          }}
        />;
      case 'create-case':
        return <CreateCase onComplete={() => setCurrentView('cases')} />;
      case 'case-details':
        return <CaseDetails 
          caseId={selectedCaseId} 
          onBack={() => setCurrentView('cases')} 
        />;
      default:
        return <DashboardHome 
          onAddPatient={() => setCurrentView('add-patient')}
          onViewDoctors={() => setCurrentView('doctors')}
          onViewDoctor={(id) => {
            setSelectedDoctorId(id);
            setCurrentView('doctor-detail');
          }}
        />;
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onNavigate={handleNavigate}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <div className="flex-1 overflow-auto bg-[#f9fafb]">
        {renderContent()}
      </div>
    </div>
  );
}