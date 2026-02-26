import { useState } from 'react';
import { Users, Clock, AlertCircle, CheckCircle, Search } from 'lucide-react';

export default function CheckInQueue() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const queueData = [
    {
      id: 'APT-001',
      tokenNumber: 'C-01',
      patient: 'John Smith',
      patientId: 'PT-001',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      appointmentTime: '09:00 AM',
      status: 'waiting',
      priority: 'normal',
      checkInTime: '08:55 AM',
    },
    {
      id: 'APT-002',
      tokenNumber: 'O-01',
      patient: 'Emma Davis',
      patientId: 'PT-002',
      doctor: 'Dr. Michael Chen',
      department: 'Orthopedics',
      appointmentTime: '09:30 AM',
      status: 'in-consultation',
      priority: 'normal',
      checkInTime: '09:25 AM',
    },
    {
      id: 'APT-003',
      tokenNumber: 'C-02',
      patient: 'Robert Wilson',
      patientId: 'PT-003',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      appointmentTime: '10:00 AM',
      status: 'waiting',
      priority: 'high',
      checkInTime: '09:50 AM',
    },
    {
      id: 'APT-004',
      tokenNumber: 'N-01',
      patient: 'Lisa Anderson',
      patientId: 'PT-004',
      doctor: 'Dr. Priya Patel',
      department: 'Neurology',
      appointmentTime: '10:30 AM',
      status: 'scheduled',
      priority: 'normal',
      checkInTime: null,
    },
    {
      id: 'APT-005',
      tokenNumber: 'O-02',
      patient: 'Michael Brown',
      patientId: 'PT-005',
      doctor: 'Dr. Michael Chen',
      department: 'Orthopedics',
      appointmentTime: '11:00 AM',
      status: 'scheduled',
      priority: 'normal',
      checkInTime: null,
    },
  ];

  const departments = [...new Set(queueData.map(item => item.department))];
  
  const filteredQueue = selectedDepartment === 'all' 
    ? queueData 
    : queueData.filter(item => item.department === selectedDepartment);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'scheduled': 'bg-gray-100 text-gray-700',
      'waiting': 'bg-yellow-100 text-yellow-700',
      'in-consultation': 'bg-[#E0773B] text-white',
      'completed': 'bg-green-100 text-green-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const handleCheckIn = (appointmentId: string) => {
    alert(`Patient checked in for ${appointmentId}`);
  };

  const handleStartConsultation = (appointmentId: string) => {
    alert(`Consultation started for ${appointmentId}`);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="mb-6 md:mb-8 mt-16 lg:mt-0">
        <h1 className="text-xl md:text-2xl lg:text-3xl text-gray-900 mb-2">Check-In & Queue Management</h1>
        <p className="text-sm md:text-base text-gray-600">Manage patient arrivals and waiting queue</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Queue</div>
            <Users className="w-5 h-5 text-[#E0773B]" />
          </div>
          <div className="text-3xl text-gray-900">{queueData.length}</div>
        </div>

        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-yellow-700">Waiting</div>
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-3xl text-yellow-900">
            {queueData.filter(q => q.status === 'waiting').length}
          </div>
        </div>

        <div className="bg-[#fde9df] rounded-xl border border-[#fbd0be] p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#a8502a]">In Consultation</div>
            <Users className="w-5 h-5 text-[#E0773B]" />
          </div>
          <div className="text-3xl text-[#E0773B]">
            {queueData.filter(q => q.status === 'in-consultation').length}
          </div>
        </div>

        <div className="bg-red-50 rounded-xl border border-red-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-red-700">Priority Cases</div>
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div className="text-3xl text-red-900">
            {queueData.filter(q => q.priority === 'high').length}
          </div>
        </div>
      </div>

      {/* Department Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-4">
          <label className="text-sm text-gray-700">Filter by Department:</label>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedDepartment('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedDepartment === 'all'
                  ? 'bg-[#E0773B] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Departments
            </button>
            {departments.map(dept => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-[#E0773B] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Queue List by Department */}
      <div className="space-y-6">
        {departments.map(department => {
          const deptQueue = filteredQueue.filter(q => q.department === department);
          if (deptQueue.length === 0) return null;

          return (
            <div key={department} className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center justify-between">
                  <h2 className="text-gray-900">{department}</h2>
                  <span className="text-sm text-gray-600">{deptQueue.length} patients in queue</span>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {deptQueue.map((item) => (
                  <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-6">
                      {/* Token Number */}
                      <div className={`w-20 h-20 rounded-xl flex flex-col items-center justify-center flex-shrink-0 ${
                        item.priority === 'high' 
                          ? 'bg-red-100 border-2 border-red-400' 
                          : 'bg-[#fde9df]'
                      }`}>
                        <div className={`text-xs ${item.priority === 'high' ? 'text-red-600' : 'text-[#a8502a]'} mb-1`}>
                          Token
                        </div>
                        <div className={`text-xl ${item.priority === 'high' ? 'text-red-900' : 'text-[#E0773B]'}`}>
                          {item.tokenNumber}
                        </div>
                      </div>

                      {/* Patient Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-gray-900">{item.patient}</h3>
                          {item.priority === 'high' && (
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              Priority
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mb-1">
                          Patient ID: {item.patientId} • Appointment: {item.appointmentTime}
                        </div>
                        <div className="text-sm text-gray-600">
                          {item.doctor}
                        </div>
                        {item.checkInTime && (
                          <div className="text-xs text-gray-500 mt-1">
                            Checked in at {item.checkInTime}
                          </div>
                        )}
                      </div>

                      {/* Status & Actions */}
                      <div className="flex items-center gap-4">
                        <span className={`px-4 py-2 rounded-full text-xs whitespace-nowrap ${getStatusColor(item.status)}`}>
                          {item.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>

                        <div className="flex gap-2">
                          {item.status === 'scheduled' && (
                            <button
                              onClick={() => handleCheckIn(item.id)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Check In
                            </button>
                          )}

                          {item.status === 'waiting' && (
                            <button
                              onClick={() => handleStartConsultation(item.id)}
                              className="px-4 py-2 bg-[#E0773B] text-white rounded-lg hover:bg-[#c96632] transition-colors"
                            >
                              Start Consultation
                            </button>
                          )}

                          {item.status === 'in-consultation' && (
                            <div className="px-4 py-2 bg-[#fde9df] text-[#a8502a] rounded-lg flex items-center gap-2">
                              <div className="w-2 h-2 bg-[#E0773B] rounded-full animate-pulse"></div>
                              Ongoing
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {filteredQueue.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No patients in queue for this department</p>
        </div>
      )}
    </div>
  );
}