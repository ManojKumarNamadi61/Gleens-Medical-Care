import { useState } from 'react';
import { Search, Filter, Calendar, Download, MoreVertical, Grid, List, X, Check, CalendarDays } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface AppointmentListProps {
  onCreateNew: () => void;
}

export default function AppointmentList({ onCreateNew }: AppointmentListProps) {
  const { appointments, patients, doctors, updateAppointment } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);

  // Calculate tab counts
  const today = new Date().toISOString().split('T')[0];
  const allCount = appointments.length;
  const upcomingCount = appointments.filter(a => new Date(a.date) > new Date()).length;
  const todayCount = appointments.filter(a => a.date === today).length;
  const completedCount = appointments.filter(a => a.status.toLowerCase() === 'completed').length;
  const cancelledCount = appointments.filter(a => a.status.toLowerCase() === 'cancelled').length;

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = 
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesTab = true;
    if (activeTab === 'upcoming') {
      matchesTab = new Date(appointment.date) > new Date();
    } else if (activeTab === 'today') {
      matchesTab = appointment.date === today;
    } else if (activeTab === 'completed') {
      matchesTab = appointment.status.toLowerCase() === 'completed';
    } else if (activeTab === 'cancelled') {
      matchesTab = appointment.status.toLowerCase() === 'cancelled';
    }
    
    return matchesSearch && matchesTab;
  });

  // Export to CSV
  const handleExportCSV = () => {
    try {
      const headers = ['Patient', 'Doctor', 'Age', 'Date & Time', 'Duration', 'Type', 'Status'];
      
      const csvRows = filteredAppointments.map(apt => {
        const patient = patients.find(p => p.id === apt.patientId);
        const age = patient?.age || '-';
        
        return [
          apt.patientName,
          apt.doctorName,
          age,
          `${apt.date} ${apt.time}`,
          '45 min', // Default duration
          apt.type,
          apt.status
        ];
      });
      
      const csvContent = [
        headers.join(','),
        ...csvRows.map(row => row.map(cell => `"${cell}"`).join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `appointments_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Appointments exported successfully!');
    } catch (error) {
      toast.error('Failed to export data');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-[#3b82f6]/10 text-[#3b82f6]';
      case 'cancelled':
        return 'bg-[#ef4444]/10 text-[#ef4444]';
      case 'completed':
        return 'bg-[#10b981]/10 text-[#10b981]';
      case 'in progress':
        return 'bg-[#f59e0b]/10 text-[#f59e0b]';
      default:
        return 'bg-[#6b7280]/10 text-[#6b7280]';
    }
  };

  const handleAction = (appointmentId: string, action: string) => {
    switch (action) {
      case 'view':
        toast.info('View Details - Feature coming soon');
        break;
      case 'cancel':
        updateAppointment(appointmentId, { status: 'Cancelled' });
        toast.success('Appointment cancelled');
        break;
      case 'reschedule':
        toast.info('Reschedule - Feature coming soon');
        break;
      case 'progress':
        updateAppointment(appointmentId, { status: 'In Progress' });
        toast.success('Marked as in progress');
        break;
      case 'complete':
        updateAppointment(appointmentId, { status: 'Completed' });
        toast.success('Appointment completed');
        break;
    }
    setSelectedAppointment(null);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 mt-16 lg:mt-0">
        <div className="flex items-center gap-3">
          <button className="lg:hidden p-2 hover:bg-[#f9fafb] rounded-lg transition-colors">
            <svg className="w-5 h-5 text-[#4a5565]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h1 className="text-xl text-[#101828]">Appointments</h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#f9fafb] border border-[#e5e7eb] rounded-lg px-4 py-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#4a5565]" />
            <span className="text-sm text-[#4a5565]">Last Update: Jan 2024-Oct 2024</span>
          </div>

          <button 
            onClick={handleExportCSV}
            className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export to CSV</span>
          </button>

          <button 
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2" 
            onClick={onCreateNew}
          >
            <span className="text-lg">+</span>
            <span className="hidden sm:inline">Add New Patient</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'all'
              ? 'bg-[#10b981] text-white'
              : 'bg-[#f9fafb] text-[#4a5565] hover:bg-[#e5e7eb]'
          }`}
        >
          All Appointments ({allCount})
        </button>
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'upcoming'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Upcoming ({upcomingCount})
        </button>
        <button
          onClick={() => setActiveTab('today')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'today'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Today ({todayCount})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'completed'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Complete ({completedCount})
        </button>
        <button
          onClick={() => setActiveTab('cancelled')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'cancelled'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Cancelled ({cancelledCount})
        </button>
      </div>

      {/* View Controls and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-2 bg-[#f9fafb] rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-white/50'
              }`}
            >
              <List className="w-4 h-4 text-[#4a5565]" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-white/50'
              }`}
            >
              <Grid className="w-4 h-4 text-[#4a5565]" />
            </button>
          </div>
          
          <button className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#99a1af]" />
          <input
            type="text"
            placeholder="Search Patient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Appointments Table - Desktop */}
      <div className="hidden md:block bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Patient</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Doctor</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Age</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Date & Time</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Duration</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Type</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Status</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Action</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {filteredAppointments.map((appointment, idx) => {
                const patient = patients.find(p => p.id === appointment.patientId);
                const initials = appointment.patientName.split(' ').map(n => n[0]).join('');
                
                return (
                  <motion.tr
                    key={appointment.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="hover:bg-[#f9fafb] transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                          {initials}
                        </div>
                        <span className="text-sm text-[#101828] font-medium group-hover:text-[#E0773B] transition-colors">
                          {appointment.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{appointment.doctorName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{patient?.age || '-'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-[#6b7280]">
                        <div>{appointment.date}</div>
                        <div className="text-xs">{appointment.time}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">45 min</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{appointment.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 relative">
                      <button
                        onClick={() => setSelectedAppointment(selectedAppointment === appointment.id ? null : appointment.id)}
                        className="text-[#6b7280] hover:text-[#E0773B] transition-colors"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      {/* Action Dropdown */}
                      <AnimatePresence>
                        {selectedAppointment === appointment.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                            className="absolute right-0 top-12 bg-white border border-[#e5e7eb] rounded-lg shadow-lg z-10 py-2 min-w-[200px]"
                          >
                            <div className="px-4 py-2 border-b border-[#e5e7eb]">
                              <p className="text-xs font-medium text-[#101828]">Actions</p>
                            </div>
                            <button
                              onClick={() => handleAction(appointment.id, 'view')}
                              className="w-full px-4 py-2 text-left text-sm text-[#4a5565] hover:bg-[#f9fafb] transition-colors"
                            >
                              View Details
                            </button>
                            <button
                              onClick={() => handleAction(appointment.id, 'reschedule')}
                              className="w-full px-4 py-2 text-left text-sm text-[#4a5565] hover:bg-[#f9fafb] transition-colors"
                            >
                              Reschedule
                            </button>
                            <button
                              onClick={() => handleAction(appointment.id, 'progress')}
                              className="w-full px-4 py-2 text-left text-sm text-[#4a5565] hover:bg-[#f9fafb] transition-colors"
                            >
                              Mark as in progress
                            </button>
                            <button
                              onClick={() => handleAction(appointment.id, 'complete')}
                              className="w-full px-4 py-2 text-left text-sm text-[#10b981] hover:bg-[#f9fafb] transition-colors"
                            >
                              Complete Appointment
                            </button>
                            <button
                              onClick={() => handleAction(appointment.id, 'cancel')}
                              className="w-full px-4 py-2 text-left text-sm text-[#ef4444] hover:bg-[#f9fafb] transition-colors"
                            >
                              Cancel Appointment
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#6b7280]">No appointments found matching your criteria</p>
          </div>
        )}

        {/* Pagination */}
        <div className="border-t border-[#e5e7eb] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="text-[#6b7280] hover:text-[#E0773B] text-sm transition-colors">
              &lt; Previous
            </button>
          </div>
          
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 bg-[#10b981] text-white rounded-lg text-sm font-medium">
              1
            </button>
            <button className="w-8 h-8 hover:bg-[#f9fafb] text-[#6b7280] rounded-lg text-sm transition-colors">
              2
            </button>
            <button className="w-8 h-8 hover:bg-[#f9fafb] text-[#6b7280] rounded-lg text-sm transition-colors">
              3
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="text-[#6b7280] hover:text-[#E0773B] text-sm transition-colors">
              Next &gt;
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="bg-[#f9fafb] px-6 py-3 flex items-center justify-between text-sm border-t border-[#e5e7eb]">
          <span className="text-[#6b7280]">
            Showing {Math.min(10, filteredAppointments.length)} to {Math.min(10, filteredAppointments.length)} of {filteredAppointments.length} entries
          </span>
          <button className="text-[#10b981] hover:text-[#059669] font-medium transition-colors">
            Show All
          </button>
        </div>
      </div>

      {/* Appointment Cards - Mobile */}
      <div className="md:hidden space-y-4">
        {filteredAppointments.map((appointment, idx) => {
          const patient = patients.find(p => p.id === appointment.patientId);
          const initials = appointment.patientName.split(' ').map(n => n[0]).join('');
          
          return (
            <motion.div
              key={appointment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white border border-[#e5e7eb] rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {initials}
                  </div>
                  <div>
                    <h3 className="text-[#101828] font-medium">{appointment.patientName}</h3>
                    <p className="text-xs text-[#6b7280]">{appointment.doctorName}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                  {appointment.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                <div>
                  <span className="text-[#6b7280] block mb-1">Date & Time</span>
                  <span className="text-[#101828]">{appointment.date}</span>
                  <span className="text-xs text-[#6b7280] block">{appointment.time}</span>
                </div>
                <div>
                  <span className="text-[#6b7280] block mb-1">Type</span>
                  <span className="text-[#101828]">{appointment.type}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleAction(appointment.id, 'view')}
                  className="flex-1 bg-[#E0773B] text-white py-2 rounded-lg hover:bg-[#c96632] transition-colors text-sm"
                >
                  View
                </button>
                <button
                  onClick={() => handleAction(appointment.id, 'reschedule')}
                  className="flex-1 bg-[#f9fafb] text-[#101828] py-2 rounded-lg hover:bg-[#e5e7eb] transition-colors text-sm border border-[#e5e7eb]"
                >
                  Reschedule
                </button>
              </div>
            </motion.div>
          );
        })}

        {filteredAppointments.length === 0 && (
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-12 text-center">
            <p className="text-[#6b7280]">No appointments found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}