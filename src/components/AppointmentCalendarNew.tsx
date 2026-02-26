import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface AppointmentCalendarNewProps {
  onCreateNew: () => void;
}

export default function AppointmentCalendarNew({ onCreateNew }: AppointmentCalendarNewProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 9, 22)); // October 22, 2024
  const [selectedDoctor, setSelectedDoctor] = useState<string>('all');

  // Sample appointments data
  const appointments = [
    {
      id: 1,
      patientName: 'Marvin McKinney',
      specialty: 'HTN',
      day: 'MON',
      date: 22,
      startTime: '10:00 AM',
      endTime: '11 AM',
      color: 'bg-[#d1fae5]'
    },
    {
      id: 2,
      patientName: 'Marvin McKinney',
      specialty: 'HTN',
      day: 'TUE',
      date: 23,
      startTime: '10 AM',
      endTime: '11 AM',
      color: 'bg-[#d1fae5]'
    },
    {
      id: 3,
      patientName: 'Savannah Nguyer',
      specialty: 'DM',
      day: 'WED',
      date: 24,
      startTime: '11 AM',
      endTime: '12 PM',
      color: 'bg-[#dbeafe]'
    },
    {
      id: 4,
      patientName: 'Ronald Richards',
      specialty: 'ALS',
      day: 'WED',
      date: 24,
      startTime: '11 AM',
      endTime: '12 PM',
      color: 'bg-[#fef3c7]'
    },
    {
      id: 5,
      patientName: 'Ralph Edwards',
      specialty: 'GERD',
      day: 'THU',
      date: 25,
      startTime: '10 AM',
      endTime: '11 AM',
      color: 'bg-[#fce7f3]'
    },
    {
      id: 6,
      patientName: 'Kristin Watson',
      specialty: 'BA',
      day: 'FRI',
      date: 26,
      startTime: '11 AM',
      endTime: '12 PM',
      color: 'bg-[#fef3c7]'
    },
    {
      id: 7,
      patientName: 'Leslie Alexander',
      specialty: 'IBD',
      day: 'FRI',
      date: 26,
      startTime: '10 AM',
      endTime: '11 AM',
      color: 'bg-[#fef3c7]'
    }
  ];

  const weekDays = [
    { day: 'MON', date: 22, fullDate: 'MON 22' },
    { day: 'TUE', date: 23, fullDate: 'TUE 23' },
    { day: 'WED', date: 24, fullDate: 'WED 24' },
    { day: 'THU', date: 25, fullDate: 'THU 25' },
    { day: 'FRI', date: 26, fullDate: 'FRI 26' }
  ];

  const timeSlots = [
    '10 AM',
    '11 AM',
    '12 PM',
    '1 PM',
    '2 PM',
    '3 PM',
    '4 PM'
  ];

  const getAppointmentsForSlot = (day: string, time: string) => {
    return appointments.filter(apt => 
      apt.day === day && 
      (apt.startTime === time || apt.startTime.includes(time.split(' ')[0]))
    );
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentDate(newDate);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 mt-16 lg:mt-0">
        <div>
          <h1 className="text-xl text-[#101828] mb-1">Book Appointment Calendar</h1>
          <div className="flex items-center gap-2 text-sm text-[#4a5565] bg-[#f9fafb] border border-[#e5e7eb] rounded-lg px-3 py-2 w-fit">
            <Calendar className="w-4 h-4" />
            <span>Last Update: Jan 2024-Oct 2024</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select 
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
          >
            <option value="all">Doctors</option>
            <option value="dr-sarah">Dr. Sarah Johnson</option>
            <option value="dr-michael">Dr. Michael Chen</option>
            <option value="dr-emily">Dr. Emily Brown</option>
          </select>

          <button 
            onClick={onCreateNew}
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Book appointment</span>
          </button>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigateWeek('prev')}
          className="p-2 hover:bg-[#f9fafb] rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-[#4a5565]" />
        </button>
        
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#4a5565]" />
          <span className="text-sm text-[#4a5565] font-medium">
            Week of {currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        <button
          onClick={() => navigateWeek('next')}
          className="p-2 hover:bg-[#f9fafb] rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-[#4a5565]" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Header Row */}
            <div className="grid grid-cols-6 border-b border-[#e5e7eb]">
              <div className="p-4 bg-[#f9fafb]">
                <span className="text-xs font-medium text-[#4a5565]">Time</span>
              </div>
              {weekDays.map((day) => (
                <div key={day.date} className="p-4 bg-[#f9fafb] text-center border-l border-[#e5e7eb]">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs font-medium text-[#4a5565]">{day.fullDate}</span>
                    {day.date === 23 && (
                      <div className="w-2 h-2 bg-[#00bc7d] rounded-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            {timeSlots.map((time, index) => (
              <div key={time} className="grid grid-cols-6 border-b border-[#e5e7eb] last:border-0">
                <div className="p-4 bg-[#f9fafb] flex items-start">
                  <span className="text-sm text-[#4a5565]">{time}</span>
                </div>
                {weekDays.map((day) => {
                  const slotAppointments = getAppointmentsForSlot(day.day, time);
                  return (
                    <div 
                      key={`${day.date}-${time}`} 
                      onClick={() => onCreateNew()}
                      className="p-2 border-l border-[#e5e7eb] min-h-[80px] relative cursor-pointer hover:bg-[#f9fafb] transition-colors"
                    >
                      {slotAppointments.map((apt, aptIndex) => (
                        <motion.div
                          key={apt.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 + aptIndex * 0.02 }}
                          className={`${apt.color} rounded-lg p-2 mb-2 cursor-pointer hover:shadow-md transition-shadow`}
                        >
                          <div className="flex items-start gap-2">
                            <div className="w-6 h-6 bg-gradient-to-br from-[#00bc7d] to-[#059669] rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0">
                              {apt.patientName.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-[#101828] truncate">{apt.patientName}</p>
                              <p className="text-[10px] text-[#4a5565]">{apt.startTime} – {apt.endTime}</p>
                            </div>
                            <div className="bg-white px-2 py-0.5 rounded text-[10px] font-medium text-[#4a5565]">
                              {apt.specialty}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center gap-6 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#d1fae5] rounded"></div>
          <span className="text-sm text-[#4a5565]">HTN - Hypertension</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#dbeafe] rounded"></div>
          <span className="text-sm text-[#4a5565]">DM - Diabetes</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#fef3c7] rounded"></div>
          <span className="text-sm text-[#4a5565]">Multiple Conditions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#fce7f3] rounded"></div>
          <span className="text-sm text-[#4a5565]">GERD - Acid Reflux</span>
        </div>
      </div>
    </div>
  );
}