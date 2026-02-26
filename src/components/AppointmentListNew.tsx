import { useState } from 'react';
import { Calendar, Download, FileText, Plus, MoreVertical, Grid, List, Filter, Search } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface AppointmentListNewProps {
  onCreateNew: () => void;
  onViewCalendar: () => void;
}

export default function AppointmentListNew({ onCreateNew, onViewCalendar }: AppointmentListNewProps) {
  const { appointments } = useAppData();
  const [selectedTab, setSelectedTab] = useState<'all' | 'upcoming' | 'today' | 'complete' | 'cancelled'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null);

  // Mock appointment data with all fields
  const appointmentData = [
    {
      id: 'APT-001',
      patientName: 'Willy Ben Chen',
      patientAge: 27,
      doctor: 'Dr. Sarah Johnson',
      date: '10-02-2025',
      time: '10:00 AM',
      duration: '30 min',
      type: 'Check-up',
      status: 'Confirmed'
    },
    {
      id: 'APT-002',
      patientName: 'Nicholas Robertson',
      patientAge: 22,
      doctor: 'Dr. Michael Chen',
      date: '10-02-2025',
      time: '10:40 AM',
      duration: '45 min',
      type: 'Consultation',
      status: 'Cancelled'
    },
    {
      id: 'APT-003',
      patientName: 'Sarah Mitchell',
      patientAge: 33,
      doctor: 'Dr. James Wilson',
      date: '10-02-2025',
      time: '11:15 AM',
      duration: '25 min',
      type: 'Follow-up',
      status: 'Completed'
    },
    {
      id: 'APT-004',
      patientName: 'James Wong',
      patientAge: 19,
      doctor: 'Dr. Lisa Patel',
      date: '10-02-2025',
      time: '12:05 PM',
      duration: '45 min',
      type: 'Dental Cleaning',
      status: 'In Progress'
    },
    {
      id: 'APT-005',
      patientName: 'Lisa Garcia',
      patientAge: 23,
      doctor: 'Dr. Emily Rodriguez',
      date: '10-02-2025',
      time: '12:50 PM',
      duration: '45 min',
      type: 'X-Ray',
      status: 'Cancelled'
    },
    {
      id: 'APT-006',
      patientName: 'Emily Watson',
      patientAge: 40,
      doctor: 'Dr. Jennifer Lee',
      date: '10-02-2025',
      time: '01:35 PM',
      duration: '45 min',
      type: 'Therapy Session',
      status: 'Confirmed'
    },
    {
      id: 'APT-007',
      patientName: 'Ahmed Ibrahim',
      patientAge: 37,
      doctor: 'Dr. Thomas Brown',
      date: '10-02-2025',
      time: '01:50',
      duration: '15 min',
      type: 'Consultation',
      status: 'In Progress'
    },
    {
      id: 'APT-008',
      patientName: 'David Miller',
      patientAge: 37,
      doctor: 'Dr. Emily Rodriguez',
      date: '10-02-2025',
      time: '04:02 PM',
      duration: '1 Hour',
      type: 'Annual Physical',
      status: 'In Progress'
    },
    {
      id: 'APT-009',
      patientName: 'Amanda Clark',
      patientAge: 37,
      doctor: 'Dr. Jennifer Lee',
      date: '10-02-2025',
      time: '05:00',
      duration: '30 min',
      type: 'Diabetes',
      status: 'In Progress'
    },
    {
      id: 'APT-010',
      patientName: 'Kevin Martinez',
      patientAge: 37,
      doctor: 'Dr. Sarah Johnson',
      date: '10-02-2025',
      time: '05:30 PM',
      duration: '45 min',
      type: 'Therapy Session',
      status: 'In Progress'
    },
    {
      id: 'APT-011',
      patientName: 'Sophia Wilson',
      patientAge: 37,
      doctor: 'Dr. Michael Chen',
      date: '10-02-2025',
      time: '06:30 PM',
      duration: '60 min',
      type: 'Dental Cleaning',
      status: 'In Progress'
    }
  ];

  // Filter appointments based on tab
  const filteredAppointments = appointmentData.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedTab === 'all') return matchesSearch;
    if (selectedTab === 'upcoming') return matchesSearch && (apt.status === 'Confirmed');
    if (selectedTab === 'today') return matchesSearch && apt.date === '10-02-2025';
    if (selectedTab === 'complete') return matchesSearch && apt.status === 'Completed';
    if (selectedTab === 'cancelled') return matchesSearch && apt.status === 'Cancelled';
    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    if (status === 'Confirmed') return 'bg-[#dbeafe] text-[#1e40af]';
    if (status === 'Cancelled') return 'bg-[#fee2e2] text-[#991b1b]';
    if (status === 'Completed') return 'bg-[#d1fae5] text-[#065f46]';
    if (status === 'In Progress') return 'bg-[#fef3c7] text-[#92400e]';
    return 'bg-[#f3f4f6] text-[#4a5565]';
  };

  const getTabCount = (tab: string) => {
    if (tab === 'all') return appointmentData.length;
    if (tab === 'upcoming') return appointmentData.filter(a => a.status === 'Confirmed').length;
    if (tab === 'today') return appointmentData.filter(a => a.date === '10-02-2025').length;
    if (tab === 'complete') return appointmentData.filter(a => a.status === 'Completed').length;
    if (tab === 'cancelled') return appointmentData.filter(a => a.status === 'Cancelled').length;
    return 0;
  };

  const handleAction = (action: string, appointmentId: string, patientName: string) => {
    setOpenActionMenu(null);
    
    switch (action) {
      case 'view':
        toast.info(`View details for ${patientName}`);
        break;
      case 'reschedule':
        toast.info(`Reschedule appointment for ${patientName}`);
        break;
      case 'book':
        onCreateNew();
        break;
      case 'mark':
        toast.success(`Marked appointment as in progress`);
        break;
      case 'cancel':
        toast.error(`Cancelled appointment for ${patientName}`);
        break;
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 mt-16 lg:mt-0">
        <div>
          <h1 className="text-xl text-[#101828] mb-1">Appointments</h1>
          <div className="flex items-center gap-2 text-sm text-[#4a5565] bg-[#f9fafb] border border-[#e5e7eb] rounded-lg px-3 py-2 w-fit">
            <Calendar className="w-4 h-4" />
            <span>Last Update: Jan 2024-Oct 2024</span>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button className="bg-white border border-[rgba(0,0,0,0.1)] text-[#001200] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2 text-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export to CSV</span>
          </button>

          <button className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Generate Report</span>
          </button>

          <button 
            onClick={onViewCalendar}
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Calendar View</span>
          </button>

          <button 
            onClick={onCreateNew}
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Appointment</span>
          </button>
        </div>
      </div>

      {/* Tabs and Actions */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedTab('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedTab === 'all'
                  ? 'bg-[#00bc7d] text-white'
                  : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
              }`}
            >
              All Appointments ({getTabCount('all')})
            </button>
            <button
              onClick={() => setSelectedTab('upcoming')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedTab === 'upcoming'
                  ? 'bg-[#00bc7d] text-white'
                  : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
              }`}
            >
              Upcoming ({getTabCount('upcoming')})
            </button>
            <button
              onClick={() => setSelectedTab('today')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedTab === 'today'
                  ? 'bg-[#00bc7d] text-white'
                  : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
              }`}
            >
              Today ({getTabCount('today')})
            </button>
            <button
              onClick={() => setSelectedTab('complete')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedTab === 'complete'
                  ? 'bg-[#00bc7d] text-white'
                  : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
              }`}
            >
              Complete ({getTabCount('complete')})
            </button>
            <button
              onClick={() => setSelectedTab('cancelled')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedTab === 'cancelled'
                  ? 'bg-[#00bc7d] text-white'
                  : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
              }`}
            >
              Cancelled ({getTabCount('cancelled')})
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button className="p-2 bg-white border border-[#e5e7eb] rounded-lg text-[#4a5565] hover:bg-[#f9fafb]">
                <Grid className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#E0773B] bg-[#fff7ed] rounded-lg">
                <List className="w-4 h-4" />
              </button>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] hover:border-[#E0773B] transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#99a1af]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Patient..."
                className="w-64 pl-10 pr-4 py-2 border border-[#e5e7eb] rounded-lg text-sm text-[#001200] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#e5e7eb]" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Patient</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Doctor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Age</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Date & Time</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Duration</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment, index) => (
                <motion.tr
                  key={appointment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                >
                  <td className="px-4 py-4">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#e5e7eb]" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#00bc7d] to-[#059669] rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 text-sm">
                        {appointment.patientName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-[#101828] font-medium">{appointment.patientName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">{appointment.doctor}</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">{appointment.patientAge}</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">
                    <div>{appointment.date}</div>
                    <div className="text-xs text-[#99a1af]">{appointment.time}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">{appointment.duration}</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">{appointment.type}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 relative">
                    <button
                      onClick={() => setOpenActionMenu(openActionMenu === appointment.id ? null : appointment.id)}
                      className="p-1 hover:bg-[#f9fafb] rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-5 h-5 text-[#4a5565]" />
                    </button>

                    <AnimatePresence>
                      {openActionMenu === appointment.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#e5e7eb] rounded-lg shadow-lg z-10 py-1"
                        >
                          <button
                            onClick={() => handleAction('view', appointment.id, appointment.patientName)}
                            className="w-full px-4 py-2 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors"
                          >
                            View Details
                          </button>
                          <button
                            onClick={() => handleAction('reschedule', appointment.id, appointment.patientName)}
                            className="w-full px-4 py-2 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors"
                          >
                            Reschedule Appointment
                          </button>
                          <button
                            onClick={() => handleAction('book', appointment.id, appointment.patientName)}
                            className="w-full px-4 py-2 text-left text-sm text-[#E0773B] hover:bg-[#f9fafb] transition-colors"
                          >
                            Book Appointment
                          </button>
                          <div className="border-t border-[#e5e7eb] my-1"></div>
                          <button
                            onClick={() => handleAction('mark', appointment.id, appointment.patientName)}
                            className="w-full px-4 py-2 text-left text-sm text-[#4a5565] hover:bg-[#f9fafb] transition-colors"
                          >
                            Mark as in Progress
                          </button>
                          <button
                            onClick={() => handleAction('cancel', appointment.id, appointment.patientName)}
                            className="w-full px-4 py-2 text-left text-sm text-[#dc2626] hover:bg-[#f9fafb] transition-colors"
                          >
                            Cancel Appointment
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[#e5e7eb]">
          <button className="px-3 py-1 text-sm text-[#4a5565] hover:text-[#101828] transition-colors">
            &lt; Previous
          </button>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 bg-[#00bc7d] text-white rounded-lg text-sm font-medium">1</button>
            <button className="w-8 h-8 hover:bg-[#f9fafb] rounded-lg text-sm text-[#4a5565] transition-colors">2</button>
            <button className="w-8 h-8 hover:bg-[#f9fafb] rounded-lg text-sm text-[#4a5565] transition-colors">3</button>
            <span className="text-sm text-[#4a5565]">...</span>
            <button className="w-8 h-8 hover:bg-[#f9fafb] rounded-lg text-sm text-[#4a5565] transition-colors">20</button>
          </div>
          <button className="px-3 py-1 text-sm text-[#00bc7d] hover:text-[#059669] transition-colors font-medium">
            Next &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
