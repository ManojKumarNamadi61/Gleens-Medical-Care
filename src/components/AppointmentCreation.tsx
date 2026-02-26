import { useState } from 'react';
import { X, Calendar, ChevronDown } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';
import { motion } from 'motion/react';

interface AppointmentCreationProps {
  onComplete: () => void;
}

export default function AppointmentCreation({ onComplete }: AppointmentCreationProps) {
  const { patients, doctors, addAppointment, departments } = useAppData();
  
  const [patientType, setPatientType] = useState<'existing' | 'new'>('existing');
  const [formData, setFormData] = useState({
    searchPatient: '',
    fullName: '',
    mobileNumber: '',
    appointmentDate: '',
    appointmentTime: '',
    reasonForVisit: '',
    department: '',
    doctor: '',
    consultationFee: '500',
    status: 'Pending'
  });

  // Get unique departments from both departments list and doctor specializations
  const allDepartments = Array.from(new Set([
    ...departments.map(d => d.name),
    ...doctors.map(d => d.specialization)
  ])).sort();

  const timeSlots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'];
  const statusOptions = ['Pending', 'Confirmed', 'Scheduled'];

  // Filter doctors by selected department
  const filteredDoctors = formData.department 
    ? doctors.filter(d => d.specialization === formData.department || d.department === formData.department)
    : doctors;

  // Filter patients for search
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(formData.searchPatient.toLowerCase()) ||
    p.phone.includes(formData.searchPatient)
  );

  const handlePatientSelect = (patient: typeof patients[0]) => {
    setFormData({
      ...formData,
      searchPatient: patient.name,
      fullName: patient.name,
      mobileNumber: patient.phone
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.fullName || !formData.mobileNumber) {
      toast.error('Please fill in patient details');
      return;
    }

    if (!formData.appointmentDate || !formData.appointmentTime) {
      toast.error('Please select appointment date and time');
      return;
    }

    if (!formData.department || !formData.doctor) {
      toast.error('Please select department and doctor');
      return;
    }

    const selectedDoctor = doctors.find(d => d.id === formData.doctor);
    
    if (selectedDoctor) {
      addAppointment({
        patientId: patientType === 'existing' 
          ? patients.find(p => p.name === formData.fullName)?.id || 'PT-NEW'
          : 'PT-NEW',
        patientName: formData.fullName,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        date: formData.appointmentDate,
        time: formData.appointmentTime,
        type: 'Consultation',
        status: formData.status,
        reason: formData.reasonForVisit || 'General consultation'
      });

      toast.success('Appointment booked successfully!');
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#e5e7eb] mt-16 lg:mt-0">
          <div>
            <h1 className="text-2xl text-[#101828]">Book New Appointment</h1>
            <p className="text-[#6b7280] text-sm mt-1">Schedule a new patient appointment</p>
          </div>
          <button
            onClick={onComplete}
            className="text-[#6b7280] hover:text-[#101828] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Patient Type */}
          <div className="space-y-2">
            <label className="text-sm text-[#101828] block">Patient Type</label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPatientType('existing')}
                className="flex items-center gap-2"
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  patientType === 'existing' ? 'border-[#00bc7d] border-[6px]' : 'border-[#d1d5dc]'
                }`} />
                <span className="text-[#4a5565]">Existing Patient</span>
              </button>
              <button
                type="button"
                onClick={() => setPatientType('new')}
                className="flex items-center gap-2"
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  patientType === 'new' ? 'border-[#00bc7d] border-[6px]' : 'border-[#d1d5dc]'
                }`} />
                <span className="text-[#4a5565]">New Patient</span>
              </button>
            </div>
          </div>

          {/* Section 1: Personal Information */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                1
              </div>
              <h3 className="text-[#101828]">Personal Information</h3>
            </div>

            <div className="space-y-6">
              {/* Search Patient - Only for existing patients */}
              {patientType === 'existing' && (
                <div className="space-y-2 relative">
                  <label className="text-sm text-[#101828] block">Search Patient</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.searchPatient}
                      onChange={(e) => setFormData({ ...formData, searchPatient: e.target.value })}
                      placeholder="Search by Name / Phone Number"
                      className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                  
                  {/* Patient Search Results */}
                  {formData.searchPatient && filteredPatients.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-[#e5e7eb] rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {filteredPatients.slice(0, 5).map((patient) => (
                        <button
                          key={patient.id}
                          type="button"
                          onClick={() => handlePatientSelect(patient)}
                          className="w-full px-4 py-2 text-left hover:bg-[#f9fafb] text-sm text-[#101828] border-b border-[#e5e7eb] last:border-0"
                        >
                          <div className="font-medium">{patient.name}</div>
                          <div className="text-xs text-[#6b7280]">{patient.phone}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Full Name and Mobile Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Full Name *</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter full name"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Mobile Number *</label>
                  <input
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="Enter mobile number"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Appointment Details */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                2
              </div>
              <h3 className="text-[#101828]">Appointment Details</h3>
            </div>

            <div className="space-y-6">
              {/* Appointment Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Appointment Date*</label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.appointmentDate}
                      onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                      required
                      className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Appointment Time*</label>
                  <div className="relative">
                    <select
                      value={formData.appointmentTime}
                      onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                      required
                      className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="">Select Time</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Reason for Visit */}
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Reason for Visit</label>
                <textarea
                  value={formData.reasonForVisit}
                  onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                  placeholder="Describe symptoms or reason for appointment"
                  rows={4}
                  className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Doctor & Department */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                3
              </div>
              <h3 className="text-[#101828]">Doctor & Department</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Select Department*</label>
                <div className="relative">
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value, doctor: '' })}
                    required
                    className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                  >
                    <option value="">Choose Department</option>
                    {allDepartments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Select Doctor*</label>
                <div className="relative">
                  <select
                    value={formData.doctor}
                    onChange={(e) => {
                      const doctor = doctors.find(d => d.id === e.target.value);
                      setFormData({ 
                        ...formData, 
                        doctor: e.target.value,
                        consultationFee: doctor?.consultationFee || '500'
                      });
                    }}
                    required
                    disabled={!formData.department}
                    className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white disabled:bg-[#f9fafb] disabled:cursor-not-allowed"
                  >
                    <option value="">Choose Doctor</option>
                    {filteredDoctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Payment & Status */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                4
              </div>
              <h3 className="text-[#101828]">Payment & Status</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Consultation Fee*</label>
                <div className="relative">
                  <input
                    type="text"
                    value={`₹ ${formData.consultationFee}`}
                    readOnly
                    className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#717182] bg-[#f9fafb] cursor-not-allowed"
                  />
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none opacity-50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Status *</label>
                <div className="relative">
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    required
                    className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="button"
              onClick={onComplete}
              className="flex-1 px-6 py-3 border border-[#e5e7eb] text-[#101828] rounded-lg hover:bg-[#f9fafb] transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-[#E0773B] hover:bg-[#c96632] text-white rounded-lg transition-colors font-medium"
            >
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}