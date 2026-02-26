import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, User, Plus, Filter } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

interface AppointmentCalendarProps {
  onCreateNew: () => void;
}

export default function AppointmentCalendar({ onCreateNew }: AppointmentCalendarProps) {
  const { appointments, doctors } = useAppData();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [filterDoctor, setFilterDoctor] = useState('all');
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  // Get month data
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Generate calendar days
  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  // Get appointments for a specific date
  const getAppointmentsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.filter(apt => {
      const matchesDate = apt.date === dateStr;
      const matchesDoctor = filterDoctor === 'all' || apt.doctorId === filterDoctor;
      return matchesDate && matchesDoctor;
    });
  };

  // Get appointments for selected date
  const selectedDateAppointments = selectedDate
    ? appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        const matchesDate = 
          aptDate.getFullYear() === selectedDate.getFullYear() &&
          aptDate.getMonth() === selectedDate.getMonth() &&
          aptDate.getDate() === selectedDate.getDate();
        const matchesDoctor = filterDoctor === 'all' || apt.doctorId === filterDoctor;
        return matchesDate && matchesDoctor;
      }).sort((a, b) => {
        const timeA = a.time.replace(/[^0-9:]/g, '');
        const timeB = b.time.replace(/[^0-9:]/g, '');
        return timeA.localeCompare(timeB);
      })
    : [];

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    );
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-[#f9fafb] min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8 mt-16 lg:mt-0">
        <div>
          <h1 className="text-[#101828] mb-2">Appointment Calendar</h1>
          <p className="text-[#4a5565]">View and manage all appointments</p>
        </div>
        <button
          onClick={onCreateNew}
          className="bg-[#E0773B] text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>New Appointment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-4 md:p-6">
            {/* Calendar Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-xl text-[#101828]">
                  {monthNames[month]} {year}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToPreviousMonth}
                    className="p-2 hover:bg-[#f9fafb] rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-[#4a5565]" />
                  </button>
                  <button
                    onClick={goToNextMonth}
                    className="p-2 hover:bg-[#f9fafb] rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-5 h-5 text-[#4a5565]" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={goToToday}
                  className="px-4 py-2 bg-[#f9fafb] text-[#101828] rounded-lg hover:bg-[#e5e7eb] transition-colors text-sm"
                >
                  Today
                </button>
                <select
                  value={filterDoctor}
                  onChange={(e) => setFilterDoctor(e.target.value)}
                  className="flex-1 sm:flex-none px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                >
                  <option value="all">All Doctors</option>
                  {doctors.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="overflow-x-auto">
              <div className="min-w-[280px]">
                {/* Week Days Header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {weekDays.map(day => (
                    <div
                      key={day}
                      className="text-center text-xs md:text-sm text-[#4a5565] py-2"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, index) => {
                    if (day === null) {
                      return <div key={`empty-${index}`} className="aspect-square" />;
                    }

                    const dayAppointments = getAppointmentsForDate(day);
                    const hasAppointments = dayAppointments.length > 0;

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDate(new Date(year, month, day))}
                        className={`
                          aspect-square p-1 md:p-2 rounded-lg transition-all relative
                          ${isToday(day) ? 'bg-[#E0773B] text-white' : ''}
                          ${isSelected(day) && !isToday(day) ? 'bg-[#FFF0EA] border-2 border-[#E0773B]' : ''}
                          ${!isToday(day) && !isSelected(day) ? 'hover:bg-[#f9fafb]' : ''}
                        `}
                      >
                        <div className="text-xs md:text-sm">
                          {day}
                        </div>
                        {hasAppointments && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5">
                            {dayAppointments.slice(0, 3).map((_, i) => (
                              <div
                                key={i}
                                className={`w-1 h-1 rounded-full ${
                                  isToday(day) ? 'bg-white' : 'bg-[#E0773B]'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 mt-6 pt-6 border-t border-[#e5e7eb] text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#E0773B] rounded"></div>
                <span className="text-[#4a5565]">Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#FFF0EA] border-2 border-[#E0773B] rounded"></div>
                <span className="text-[#4a5565]">Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#E0773B] rounded-full"></div>
                <span className="text-[#4a5565]">Has Appointments</span>
              </div>
            </div>
          </div>
        </div>

        {/* Appointments List for Selected Date */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-4 md:p-6 sticky top-4">
            <h3 className="text-[#101828] mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#E0773B]" />
              {selectedDate
                ? `${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`
                : 'Select a Date'}
            </h3>

            {selectedDate && selectedDateAppointments.length > 0 ? (
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {selectedDateAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-3 bg-[#f9fafb] rounded-lg hover:bg-gray-100 transition-colors border border-[#e5e7eb]"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 text-sm text-[#E0773B]">
                        <Clock className="w-4 h-4" />
                        <span>{apt.time}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        apt.status.toLowerCase() === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                        apt.status.toLowerCase() === 'completed' ? 'bg-green-100 text-green-700' :
                        apt.status.toLowerCase() === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-2 text-[#101828]">
                        <User className="w-4 h-4 text-[#4a5565]" />
                        <span>{apt.patientName}</span>
                      </div>
                      <div className="text-[#4a5565] ml-6">
                        {apt.doctorName}
                      </div>
                      <div className="text-[#4a5565] ml-6 text-xs">
                        {apt.type}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : selectedDate ? (
              <div className="text-center py-12 text-[#4a5565]">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No appointments scheduled</p>
                <p className="text-sm mt-1">for this date</p>
                <button
                  onClick={onCreateNew}
                  className="mt-4 text-[#E0773B] hover:text-[#c96632] text-sm flex items-center gap-1 mx-auto"
                >
                  <Plus className="w-4 h-4" />
                  Create Appointment
                </button>
              </div>
            ) : (
              <div className="text-center py-12 text-[#4a5565]">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>Select a date to view</p>
                <p className="text-sm mt-1">appointments</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
