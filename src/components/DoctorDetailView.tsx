import { ArrowLeft, Phone, Mail, Calendar, Clock, DollarSign, Star, Users, Award, MapPin, Activity, FileText, Eye } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

interface DoctorDetailViewProps {
  doctorId: string | null;
  onBack: () => void;
  onViewCase?: (caseId: string) => void;
  onBookAppointment?: () => void;
  onViewSchedule?: () => void;
}

export default function DoctorDetailView({ doctorId, onBack, onViewCase, onBookAppointment, onViewSchedule }: DoctorDetailViewProps) {
  const { getDoctorById, appointments, patients, getCasesByDoctorId } = useAppData();
  
  if (!doctorId) {
    return (
      <div className="p-4 md:p-6 lg:p-8 bg-[#f9fafb] min-h-screen">
        <p className="text-[#4a5565]">No doctor selected</p>
      </div>
    );
  }

  const doctor = getDoctorById(doctorId);

  if (!doctor) {
    return (
      <div className="p-4 md:p-6 lg:p-8 bg-[#f9fafb] min-h-screen">
        <p className="text-[#4a5565]">Doctor not found</p>
      </div>
    );
  }

  // Get doctor's appointments
  const doctorAppointments = appointments.filter(apt => apt.doctorId === doctor.id);
  const todayAppointments = doctorAppointments.filter(apt => {
    const today = new Date().toISOString().split('T')[0];
    return apt.date === today;
  });

  // Get doctor's patients
  const doctorPatients = patients.filter(p => p.doctor === doctor.name);

  // Get doctor's cases
  const doctorCases = getCasesByDoctorId(doctorId);

  const getAvailabilityColor = (availability: string) => {
    if (availability === 'Available') return 'bg-green-500';
    if (availability === 'On Leave') return 'bg-red-500';
    return 'bg-yellow-500';
  };

  const getAvailabilityBg = (availability: string) => {
    if (availability === 'Available') return 'bg-green-50 border-green-200';
    if (availability === 'On Leave') return 'bg-red-50 border-red-200';
    return 'bg-yellow-50 border-yellow-200';
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-[#f9fafb] min-h-screen">
      {/* Header with Back Button */}
      <div className="mb-6 md:mb-8 mt-16 lg:mt-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#4a5565] hover:text-[#E0773B] mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Doctors</span>
        </button>
        <h1 className="text-[#101828] mb-2">Doctor Profile</h1>
        <p className="text-[#4a5565]">Detailed information and statistics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Doctor Info Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            {/* Doctor Avatar & Basic Info */}
            <div className="text-center mb-6">
              <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${getAvailabilityColor(doctor.availability)}`}>
                <span className="text-white text-3xl">{doctor.name.split(' ')[1]?.charAt(0) || 'D'}</span>
              </div>
              <h2 className="text-[#101828] mb-1">{doctor.name}</h2>
              <p className="text-sm text-[#E0773B] mb-2">{doctor.specialization}</p>
              <p className="text-xs text-[#4a5565] mb-3">{doctor.qualification}</p>
              
              {/* Availability Badge */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${getAvailabilityBg(doctor.availability)}`}>
                <div className={`w-2 h-2 rounded-full ${getAvailabilityColor(doctor.availability)}`}></div>
                <span className="text-sm text-[#101828]">{doctor.availability}</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#E0773B] mb-1">{doctor.rating || 4.5}</div>
                <div className="text-xs text-[#4a5565]">Rating</div>
              </div>
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#E0773B] mb-1">{doctor.experience}</div>
                <div className="text-xs text-[#4a5565]">Experience</div>
              </div>
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#E0773B] mb-1">{doctor.totalPatients || doctor.patients}</div>
                <div className="text-xs text-[#4a5565]">Total Patients</div>
              </div>
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#E0773B] mb-1">{doctor.patientsToday || 0}</div>
                <div className="text-xs text-[#4a5565]">Today</div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-3 border-t border-gray-100 pt-4">
              <h3 className="text-sm text-[#101828] mb-3">Contact Information</h3>
              
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-[#E0773B] flex-shrink-0" />
                <span className="text-[#4a5565]">{doctor.phone}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-[#E0773B] flex-shrink-0" />
                <span className="text-[#4a5565] break-all">{doctor.email}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-[#E0773B] flex-shrink-0" />
                <span className="text-[#4a5565]">{doctor.opdTimings || 'Not specified'}</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <DollarSign className="w-4 h-4 text-[#E0773B] flex-shrink-0" />
                <span className="text-[#4a5565]">{doctor.consultationFee}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2">
              <button
                onClick={onBookAppointment}
                className="w-full bg-[#E0773B] hover:bg-[#c96632] text-white py-2.5 rounded-lg transition-colors"
              >
                Book Appointment
              </button>
              <button
                onClick={onViewSchedule}
                className="w-full bg-gray-100 hover:bg-gray-200 text-[#101828] py-2.5 rounded-lg transition-colors"
              >
                View Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Details & Stats */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Appointments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#101828]">Today's Appointments</h3>
              <span className="px-3 py-1 bg-[#E0773B] text-white rounded-full text-sm">
                {todayAppointments.length}
              </span>
            </div>

            {todayAppointments.length > 0 ? (
              <div className="space-y-3">
                {todayAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-3 bg-[#f9fafb] rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <p className="text-sm text-[#101828] mb-1">{apt.patientName}</p>
                      <p className="text-xs text-[#4a5565]">{apt.type} - {apt.reason}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#E0773B]">{apt.time}</p>
                      <p className="text-xs text-[#4a5565]">{apt.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#4a5565]">
                No appointments scheduled for today
              </div>
            )}
          </div>

          {/* All Appointments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
            <h3 className="text-[#101828] mb-4">All Appointments</h3>
            
            {doctorAppointments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#f9fafb] border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-[#101828]">Patient</th>
                      <th className="px-4 py-3 text-left text-xs text-[#101828]">Date</th>
                      <th className="px-4 py-3 text-left text-xs text-[#101828]">Time</th>
                      <th className="px-4 py-3 text-left text-xs text-[#101828]">Type</th>
                      <th className="px-4 py-3 text-left text-xs text-[#101828]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {doctorAppointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-[#f9fafb] transition-colors">
                        <td className="px-4 py-3 text-sm text-[#101828]">{apt.patientName}</td>
                        <td className="px-4 py-3 text-sm text-[#4a5565]">{apt.date}</td>
                        <td className="px-4 py-3 text-sm text-[#4a5565]">{apt.time}</td>
                        <td className="px-4 py-3 text-sm text-[#4a5565]">{apt.type}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                            apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-[#4a5565]">
                No appointments found
              </div>
            )}
          </div>

          {/* Recent Patients */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
            <h3 className="text-[#101828] mb-4">Recent Patients</h3>
            
            {doctorPatients.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctorPatients.slice(0, 6).map((patient) => (
                  <div key={patient.id} className="flex items-center gap-3 p-3 bg-[#f9fafb] rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 bg-[#E0773B] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">{patient.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#101828] truncate">{patient.name}</p>
                      <p className="text-xs text-[#4a5565]">{patient.age}Y • {patient.gender}</p>
                    </div>
                    <div className="text-xs text-[#4a5565]">
                      {patient.lastVisit}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#4a5565]">
                No patients assigned yet
              </div>
            )}
          </div>

          {/* Case Management Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#101828]">Case Management</h3>
              <span className="px-3 py-1 bg-[#E0773B] text-white rounded-full text-sm">
                {doctorCases.length}
              </span>
            </div>

            {/* Case Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#E0773B] mb-1">{doctorCases.length}</div>
                <div className="text-xs text-[#4a5565]">Total Cases</div>
              </div>
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#f59e0b] mb-1">{doctorCases.filter(c => c.status === 'Open' || c.status === 'Ongoing').length}</div>
                <div className="text-xs text-[#4a5565]">Active</div>
              </div>
              <div className="bg-[#f9fafb] rounded-lg p-3 text-center">
                <div className="text-2xl text-[#10b981] mb-1">{doctorCases.filter(c => c.status === 'Closed').length}</div>
                <div className="text-xs text-[#4a5565]">Closed</div>
              </div>
            </div>
            
            {doctorCases.length > 0 ? (
              <div className="space-y-3">
                {doctorCases.slice(0, 5).map((medicalCase) => (
                  <div key={medicalCase.id} className="flex items-center justify-between p-3 bg-[#f9fafb] rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 bg-[#E0773B] rounded-full flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[#101828] font-medium">{medicalCase.id}</p>
                        <p className="text-xs text-[#4a5565]">{medicalCase.patientName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        medicalCase.status === 'Open' ? 'bg-blue-100 text-blue-700' :
                        medicalCase.status === 'Ongoing' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {medicalCase.status}
                      </span>
                      {onViewCase && (
                        <button
                          onClick={() => onViewCase(medicalCase.id)}
                          className="text-[#E0773B] hover:text-[#c96632] transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#4a5565]">
                No cases found for this doctor
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}