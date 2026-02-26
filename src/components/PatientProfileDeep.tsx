import { useState } from 'react';
import { ArrowLeft, Plus, X, Save, Edit, Trash2, Receipt, Calendar, FileText, Stethoscope, User } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner@2.0.3';

interface PatientProfileDeepProps {
  patientId: string | null;
  onBack: () => void;
  onGenerateBill?: () => void;
  onBookAppointment?: () => void;
}

export default function PatientProfileDeep({ patientId, onBack, onGenerateBill, onBookAppointment }: PatientProfileDeepProps) {
  const { patients, updatePatient, getPatientById, payments, appointments } = useAppData();
  const [activeTab, setActiveTab] = useState<'transactions' | 'appointments' | 'casesheet'>('casesheet');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
  // Get the actual patient from context
  const patientData = patientId ? getPatientById(patientId) : null;
  
  // Edit form state
  const [editForm, setEditForm] = useState({
    name: patientData?.name || '',
    age: patientData?.age || 0,
    gender: patientData?.gender || '',
    phone: patientData?.phone || '',
    email: patientData?.email || '',
    address: patientData?.address || '',
    bloodGroup: patientData?.bloodGroup || '',
  });
  
  // Case Sheet Modular Sections - Click to Add/Remove
  const [activeSections, setActiveSections] = useState<string[]>(['chiefComplaints']);
  
  const [caseSheetData, setCaseSheetData] = useState({
    chiefComplaints: '',
    physicalExamination: '',
    medicalHistory: '',
    socialHistory: '',
    investigation: '',
    assessment: '',
    treatment: '',
    recall: '',
  });

  const availableSections = [
    { id: 'chiefComplaints', label: 'Chief Complaints', icon: Stethoscope },
    { id: 'physicalExamination', label: 'Physical Examination', icon: FileText },
    { id: 'medicalHistory', label: 'Medical History', icon: FileText },
    { id: 'socialHistory', label: 'Social History', icon: FileText },
    { id: 'investigation', label: 'Investigation', icon: FileText },
    { id: 'assessment', label: 'Assessment', icon: FileText },
    { id: 'treatment', label: 'Treatment', icon: FileText },
    { id: 'recall', label: 'Recall/Follow-up', icon: Calendar },
  ];

  // Get patient transactions
  const patientTransactions = payments.filter(p => p.patientId === patientId);
  
  // Get patient appointments
  const patientAppointments = appointments.filter(a => a.patientId === patientId);

  const addSection = (sectionId: string) => {
    if (!activeSections.includes(sectionId)) {
      setActiveSections([...activeSections, sectionId]);
    }
  };

  const removeSection = (sectionId: string) => {
    setActiveSections(activeSections.filter(s => s !== sectionId));
    setCaseSheetData({ ...caseSheetData, [sectionId]: '' });
  };

  const handleSaveCaseSheet = () => {
    toast.success('Case Sheet saved successfully!');
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setEditForm({
      name: patientData?.name || '',
      age: patientData?.age || 0,
      gender: patientData?.gender || '',
      phone: patientData?.phone || '',
      email: patientData?.email || '',
      address: patientData?.address || '',
      bloodGroup: patientData?.bloodGroup || '',
    });
  };

  const handleSaveProfile = () => {
    if (!patientId) return;
    
    updatePatient(patientId, {
      name: editForm.name,
      age: editForm.age,
      gender: editForm.gender,
      phone: editForm.phone,
      email: editForm.email,
      address: editForm.address,
      bloodGroup: editForm.bloodGroup,
    });
    
    setIsEditingProfile(false);
    toast.success('Patient profile updated successfully!');
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
  };

  const handleGenerateBill = () => {
    if (onGenerateBill) {
      onGenerateBill();
    } else {
      toast.info('Generating bill for ' + patientData?.name);
    }
  };

  const handleBookAppointment = () => {
    if (onBookAppointment) {
      onBookAppointment();
    } else {
      toast.info('Booking appointment for ' + patientData?.name);
    }
  };

  if (!patientData) {
    return (
      <div className="p-4 md:p-8 lg:ml-0 ml-0 bg-[#f9fafb] min-h-screen">
        <div className="bg-white rounded-xl border border-[#e5e7eb] p-12 text-center">
          <p className="text-[#4a5565]">Patient not found</p>
          <button
            onClick={onBack}
            className="mt-4 text-[#E0773B] hover:text-[#c96632]"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 lg:ml-0 ml-0 bg-[#f9fafb] min-h-screen mt-16 lg:mt-0">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-[#4a5565] hover:text-[#101828] mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Patient List
      </button>

      {/* Patient Header */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-4 md:p-6 mb-6">
        {!isEditingProfile ? (
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex items-start gap-4 md:gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#fde9df] rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl md:text-3xl text-[#E0773B]">{patientData.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-[#101828] mb-1">{patientData.name}</h1>
                <p className="text-[#4a5565] mb-3">Patient ID: {patientData.id}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
                  <div>
                    <span className="text-[#4a5565]">Age:</span>
                    <span className="text-[#101828] ml-2">{patientData.age} Years</span>
                  </div>
                  <div>
                    <span className="text-[#4a5565]">Gender:</span>
                    <span className="text-[#101828] ml-2">{patientData.gender}</span>
                  </div>
                  <div>
                    <span className="text-[#4a5565]">Phone:</span>
                    <span className="text-[#101828] ml-2">{patientData.phone}</span>
                  </div>
                  <div>
                    <span className="text-[#4a5565]">Email:</span>
                    <span className="text-[#101828] ml-2">{patientData.email || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-[#4a5565]">Blood Group:</span>
                    <span className="text-[#101828] ml-2">{patientData.bloodGroup || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-[#4a5565]">Last Visit:</span>
                    <span className="text-[#101828] ml-2">{patientData.lastVisit}</span>
                  </div>
                </div>
              </div>
            </div>
            <button 
              onClick={handleEditProfile}
              className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 self-start md:self-auto whitespace-nowrap"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-[#101828] mb-4">Edit Patient Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm text-[#4a5565] mb-2">Full Name *</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-[#4a5565] mb-2">Age *</label>
                <input
                  type="number"
                  value={editForm.age}
                  onChange={(e) => setEditForm({...editForm, age: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-[#4a5565] mb-2">Gender *</label>
                <select
                  value={editForm.gender}
                  onChange={(e) => setEditForm({...editForm, gender: e.target.value})}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#4a5565] mb-2">Phone *</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-[#4a5565] mb-2">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-[#4a5565] mb-2">Blood Group</label>
                <select
                  value={editForm.bloodGroup}
                  onChange={(e) => setEditForm({...editForm, bloodGroup: e.target.value})}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-[#4a5565] mb-2">Address</label>
                <textarea
                  value={editForm.address}
                  onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                  rows={2}
                  className="w-full px-4 py-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSaveProfile}
                className="bg-[#E0773B] hover:bg-[#c96632] text-white px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
              <button
                onClick={handleCancelEdit}
                className="bg-[#f9fafb] hover:bg-[#e5e7eb] text-[#101828] px-6 py-2 rounded-lg transition-colors border border-[#e5e7eb]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] mb-6">
        <div className="flex border-b border-[#e5e7eb] overflow-x-auto">
          <button
            onClick={() => setActiveTab('transactions')}
            className={`px-4 md:px-6 py-4 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'transactions'
                ? 'border-[#E0773B] text-[#E0773B]'
                : 'border-transparent text-[#4a5565] hover:text-[#101828]'
            }`}
          >
            <Receipt className="w-5 h-5" />
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-4 md:px-6 py-4 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'appointments'
                ? 'border-[#E0773B] text-[#E0773B]'
                : 'border-transparent text-[#4a5565] hover:text-[#101828]'
            }`}
          >
            <Calendar className="w-5 h-5" />
            Appointments
          </button>
          <button
            onClick={() => setActiveTab('casesheet')}
            className={`px-4 md:px-6 py-4 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'casesheet'
                ? 'border-[#E0773B] text-[#E0773B]'
                : 'border-transparent text-[#4a5565] hover:text-[#101828]'
            }`}
          >
            <FileText className="w-5 h-5" />
            Case Sheet
          </button>
        </div>

        <div className="p-4 md:p-6">
          {/* Transactions Tab */}
          {activeTab === 'transactions' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h3 className="text-[#101828]">Financial History</h3>
                <button 
                  onClick={handleGenerateBill}
                  className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg text-sm transition-colors self-start sm:self-auto whitespace-nowrap"
                >
                  Generate Bill
                </button>
              </div>
              <div className="space-y-3">
                {patientTransactions.length > 0 ? (
                  patientTransactions.map((txn) => (
                    <div key={txn.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-[#f9fafb] rounded-lg">
                      <div>
                        <div className="text-[#101828] mb-1">Payment</div>
                        <div className="text-sm text-[#4a5565]">
                          {txn.date} • Invoice: {txn.invoiceNumber}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-lg text-[#101828]">${txn.amount}</div>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                          {txn.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-[#4a5565]">
                    No transactions found
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h3 className="text-[#101828]">Appointment History</h3>
                <button 
                  onClick={handleBookAppointment}
                  className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg text-sm transition-colors self-start sm:self-auto whitespace-nowrap"
                >
                  Book New Appointment
                </button>
              </div>
              <div className="space-y-3">
                {patientAppointments.length > 0 ? (
                  patientAppointments.map((apt) => (
                    <div key={apt.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-[#f9fafb] rounded-lg">
                      <div>
                        <div className="text-[#101828] mb-1">{apt.type}</div>
                        <div className="text-sm text-[#4a5565]">
                          {apt.date} at {apt.time} • {apt.doctorName}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs self-start sm:self-auto ${
                        apt.status === 'Completed' 
                          ? 'bg-green-100 text-green-700' 
                          : apt.status === 'Scheduled'
                          ? 'bg-[#fde9df] text-[#a8502a]'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-[#4a5565]">
                    No appointments found
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Case Sheet Tab */}
          {activeTab === 'casesheet' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h3 className="text-[#101828]">Clinical Case Sheet</h3>
                <button 
                  onClick={handleSaveCaseSheet}
                  className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
                >
                  <Save className="w-4 h-4" />
                  Save Case Sheet
                </button>
              </div>

              {/* Add Section Buttons */}
              <div className="mb-6 p-4 bg-[#f9fafb] rounded-lg">
                <div className="text-sm text-[#4a5565] mb-3">Click to Add Sections:</div>
                <div className="flex flex-wrap gap-2">
                  {availableSections
                    .filter(section => !activeSections.includes(section.id))
                    .map((section) => {
                      const Icon = section.icon;
                      return (
                        <button
                          key={section.id}
                          onClick={() => addSection(section.id)}
                          className="px-3 py-2 bg-white border-2 border-[#e5e7eb] hover:border-[#E0773B] rounded-lg text-sm text-[#4a5565] hover:text-[#E0773B] flex items-center gap-2 transition-all"
                        >
                          <Plus className="w-4 h-4" />
                          {section.label}
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Active Sections */}
              <div className="space-y-4">
                {activeSections.map((sectionId) => {
                  const section = availableSections.find(s => s.id === sectionId);
                  if (!section) return null;
                  const Icon = section.icon;

                  return (
                    <div key={sectionId} className="border-2 border-[#e5e7eb] rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-[#101828]">
                          <Icon className="w-5 h-5 text-[#E0773B]" />
                          <span>{section.label}</span>
                        </div>
                        <button
                          onClick={() => removeSection(sectionId)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <textarea
                        value={caseSheetData[sectionId as keyof typeof caseSheetData]}
                        onChange={(e) => setCaseSheetData({
                          ...caseSheetData,
                          [sectionId]: e.target.value
                        })}
                        rows={4}
                        className="w-full px-4 py-3 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                        placeholder={`Enter ${section.label.toLowerCase()}...`}
                      />
                    </div>
                  );
                })}
              </div>

              {activeSections.length === 0 && (
                <div className="text-center py-12 text-[#4a5565]">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-[#e5e7eb]" />
                  <p>No sections added yet. Click "Add Section" above to start.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
