import { useState } from 'react';
import { Calendar as CalendarDays, Filter, ListIcon, Search, MapPin, Clock, User, Phone, Edit, Trash2, ChevronRight, Calendar, Plus, CheckCircle, XCircle } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import Pagination from './Pagination';

interface AppointmentManagementProps {
  onCreateNew?: () => void;
  onViewCalendar?: () => void;
  onViewList?: () => void;
}

export default function AppointmentManagement({ onCreateNew, onViewCalendar, onViewList }: AppointmentManagementProps) {
  const { appointments: contextAppointments, updateAppointment } = useAppData();
  const [selectedDate, setSelectedDate] = useState('2024-12-16');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredAppointments = contextAppointments.filter(apt => {
    if (filterStatus === 'all') return true;
    return apt.status.toLowerCase() === filterStatus;
  }).filter(apt => {
    if (!searchTerm) return true;
    return apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           apt.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedAppointments = filteredAppointments.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  const handleFilterChange = (status: string) => {
    setFilterStatus(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'scheduled': 'bg-[#fde9df] text-[#a8502a]',
      'checked-in': 'bg-green-100 text-green-700',
      'in-consultation': 'bg-[#E0773B] text-white',
      'completed': 'bg-gray-100 text-gray-700',
      'cancelled': 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getPriorityIndicator = (priority: string) => {
    if (priority === 'high') {
      return <div className="w-2 h-2 bg-red-500 rounded-full"></div>;
    }
    return null;
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 md:mb-8 mt-16 lg:mt-0">
        <div>
          <h1 className="text-gray-900 mb-2">Appointment Management</h1>
          <p className="text-gray-600">View and manage all appointments</p>
        </div>
        <div className="flex items-center gap-3">
          {onViewCalendar && (
            <button
              onClick={onViewCalendar}
              className="bg-white border-2 border-[#E0773B] text-[#E0773B] px-6 py-3 rounded-lg hover:bg-[#FFF0EA] transition-colors flex items-center gap-2"
            >
              <CalendarDays className="w-5 h-5" />
              Calendar View
            </button>
          )}
          {onViewList && (
            <button
              onClick={onViewList}
              className="bg-white border-2 border-[#E0773B] text-[#E0773B] px-6 py-3 rounded-lg hover:bg-[#FFF0EA] transition-colors flex items-center gap-2"
            >
              <CalendarDays className="w-5 h-5" />
              List View
            </button>
          )}
          <button
            onClick={onCreateNew}
            className="bg-[#E0773B] text-white px-6 py-3 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Appointment
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => handleFilterChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none"
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="checked-in">Checked In</option>
              <option value="in-consultation">In Consultation</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search patient, doctor, or ID..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="text-sm text-gray-600 mb-1">Total</div>
          <div className="text-2xl text-gray-900">{contextAppointments.length}</div>
        </div>
        <div className="bg-[#fde9df] rounded-lg border border-[#fbd0be] p-4">
          <div className="text-sm text-[#a8502a] mb-1">Scheduled</div>
          <div className="text-2xl text-[#E0773B]">
            {contextAppointments.filter(a => a.status === 'scheduled').length}
          </div>
        </div>
        <div className="bg-green-50 rounded-lg border border-green-200 p-4">
          <div className="text-sm text-green-700 mb-1">Checked In</div>
          <div className="text-2xl text-green-900">
            {contextAppointments.filter(a => a.status === 'checked-in').length}
          </div>
        </div>
        <div className="bg-[#fef5f1] rounded-lg border border-[#E0773B] p-4">
          <div className="text-sm text-[#E0773B] mb-1">In Progress</div>
          <div className="text-2xl text-[#a8502a]">
            {contextAppointments.filter(a => a.status === 'in-consultation').length}
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-700 mb-1">Completed</div>
          <div className="text-2xl text-gray-900">
            {contextAppointments.filter(a => a.status === 'completed').length}
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-gray-900">Today's Schedule - {selectedDate}</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {paginatedAppointments.map((apt, index) => {
            // Generate token from index
            const token = `T-${String(index + 1).padStart(2, '0')}`;
            // Extract department from doctor name
            const department = apt.doctorName.includes('Sarah') ? 'Cardiology' :
                             apt.doctorName.includes('Chen') ? 'Orthopedics' :
                             apt.doctorName.includes('Patel') ? 'Neurology' :
                             apt.doctorName.includes('Wilson') ? 'General Medicine' :
                             apt.doctorName.includes('Rodriguez') ? 'Pediatrics' : 'General';
            
            return (
              <div key={apt.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-start gap-4 flex-1">
                    {getPriorityIndicator(apt.priority || 'normal')}
                    
                    <div className="flex items-center justify-center w-12 h-12 bg-[#fde9df] rounded-lg flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#E0773B]" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-gray-900">{apt.time}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-600">Token: {apt.token || token}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-600">{apt.id}</span>
                      </div>
                      
                      <div className="text-gray-900 mb-1">{apt.patientName}</div>
                      <div className="text-sm text-gray-600">{apt.doctorName} • {apt.department || department}</div>
                      <div className="text-sm text-gray-500 mt-1">Visit Type: {apt.type}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs whitespace-nowrap ${getStatusColor(apt.status.toLowerCase())}`}>
                      {apt.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>

                    <div className="flex items-center gap-2">
                      {apt.status.toLowerCase() === 'scheduled' && (
                        <button 
                          onClick={() => updateAppointment(apt.id, { status: 'checked-in' })}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                          title="Check In"
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      )}
                      <button className="p-2 text-[#E0773B] hover:bg-[#fde9df] rounded-lg transition-colors" title="Reschedule">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => updateAppointment(apt.id, { status: 'cancelled' })}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                        title="Cancel"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No appointments found</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          totalItems={filteredAppointments.length}
        />
      )}
    </div>
  );
}