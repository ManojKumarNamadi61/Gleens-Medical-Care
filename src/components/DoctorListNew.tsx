import { useState } from 'react';
import { Search, UserPlus, MoreVertical, Eye, Edit, XCircle, Calendar, CalendarX } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface DoctorListNewProps {
  onAddDoctor: () => void;
  onViewDoctor: (doctorId: string) => void;
}

export default function DoctorListNew({ onAddDoctor, onViewDoctor }: DoctorListNewProps) {
  const { doctors } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null);

  // Filter doctors based on search and tab
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = 
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesTab = true;
    if (activeTab === 'available') {
      matchesTab = doctor.availability === 'Available';
    } else if (activeTab === 'busy') {
      matchesTab = doctor.availability === 'Busy';
    } else if (activeTab === 'offline') {
      matchesTab = doctor.availability === 'Offline';
    }
    
    return matchesSearch && matchesTab;
  });

  // Calculate tab counts
  const allCount = doctors.length;
  const availableCount = doctors.filter(d => d.availability === 'Available').length;
  const busyCount = doctors.filter(d => d.availability === 'Busy').length;
  const offlineCount = doctors.filter(d => d.availability === 'Offline').length;

  const getStatusColor = (availability: string) => {
    switch (availability) {
      case 'Available':
        return 'bg-[#10b981] text-white';
      case 'Busy':
        return 'bg-[#f59e0b] text-white';
      case 'Offline':
        return 'bg-[#6b7280] text-white';
      default:
        return 'bg-[#e5e7eb] text-[#6b7280]';
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 mt-16 lg:mt-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl text-[#101828] mb-1">Doctor List</h1>
            <p className="text-[#6b7280] text-sm">Manage and view all doctors</p>
          </div>
          <button
            onClick={onAddDoctor}
            className="bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2 w-fit"
          >
            <UserPlus className="w-5 h-5" />
            Add New Doctor
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden">
        {/* Tabs and Search */}
        <div className="border-b border-[#e5e7eb]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 md:p-6">
            {/* Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'all'
                    ? 'bg-[#E0773B] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                All ({allCount})
              </button>
              <button
                onClick={() => setActiveTab('available')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'available'
                    ? 'bg-[#10b981] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Available ({availableCount})
              </button>
              <button
                onClick={() => setActiveTab('busy')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'busy'
                    ? 'bg-[#f59e0b] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Busy ({busyCount})
              </button>
              <button
                onClick={() => setActiveTab('offline')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === 'offline'
                    ? 'bg-[#6b7280] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Offline ({offlineCount})
              </button>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
              <input
                type="text"
                placeholder="Search doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Table - Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
              <tr>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Doctor Name
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Specialization
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Experience
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Availability
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb] bg-white">
              {filteredDoctors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-[#6b7280]">
                    No doctors found
                  </td>
                </tr>
              ) : (
                filteredDoctors.map((doctor) => (
                  <tr
                    key={doctor.id}
                    className="hover:bg-[#f9fafb] transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {doctor.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-sm text-[#101828] font-medium">
                            {doctor.name}
                          </div>
                          <div className="text-xs text-[#6b7280]">
                            ID: {doctor.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-[#101828]">
                        {doctor.specialization}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-[#6b7280]">
                        {doctor.email}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-[#6b7280]">
                        {doctor.phone}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-[#101828]">
                        {doctor.experience} years
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(doctor.availability)}`}>
                        {doctor.availability}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap relative">
                      <button
                        onClick={() => setOpenActionMenu(openActionMenu === doctor.id ? null : doctor.id)}
                        className="text-[#6b7280] hover:text-[#E0773B] transition-colors"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      <AnimatePresence>
                        {openActionMenu === doctor.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="absolute right-0 top-full mt-1 w-56 bg-white border border-[#e5e7eb] rounded-lg shadow-lg z-10 py-1"
                          >
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                onViewDoctor(doctor.id);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors flex items-center gap-2"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                toast.info(`Edit ${doctor.name}`);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors flex items-center gap-2"
                            >
                              <Edit className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                toast.info(`Disable ${doctor.name}`);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors flex items-center gap-2"
                            >
                              <XCircle className="w-4 h-4" />
                              Disable
                            </button>
                            <div className="border-t border-[#e5e7eb] my-1"></div>
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                toast.success(`Book appointment with ${doctor.name}`);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm text-[#E0773B] hover:bg-[#fff7ed] transition-colors flex items-center gap-2"
                            >
                              <Calendar className="w-4 h-4" />
                              Book Appointment
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                toast.error(`Cancel appointment with ${doctor.name}`);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm text-[#dc2626] hover:bg-[#fef2f2] transition-colors flex items-center gap-2"
                            >
                              <CalendarX className="w-4 h-4" />
                              Cancel Appointment
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-[#e5e7eb]">
          {filteredDoctors.length === 0 ? (
            <div className="p-8 text-center text-[#6b7280]">
              No doctors found
            </div>
          ) : (
            filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="p-4 relative">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white font-semibold">
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[#101828] font-medium mb-1">{doctor.name}</h4>
                    <p className="text-sm text-[#6b7280]">{doctor.specialization}</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(doctor.availability)}`}>
                      {doctor.availability}
                    </span>
                  </div>
                  <button
                    onClick={() => setOpenActionMenu(openActionMenu === doctor.id ? null : doctor.id)}
                    className="text-[#6b7280] hover:text-[#E0773B] transition-colors"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>

                  <AnimatePresence>
                    {openActionMenu === doctor.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute right-4 top-12 w-56 bg-white border border-[#e5e7eb] rounded-lg shadow-lg z-10 py-1"
                      >
                        <button
                          onClick={() => {
                            setOpenActionMenu(null);
                            onViewDoctor(doctor.id);
                          }}
                          className="w-full px-4 py-2.5 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors flex items-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                        <button
                          onClick={() => {
                            setOpenActionMenu(null);
                            toast.info(`Edit ${doctor.name}`);
                          }}
                          className="w-full px-4 py-2.5 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors flex items-center gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setOpenActionMenu(null);
                            toast.info(`Disable ${doctor.name}`);
                          }}
                          className="w-full px-4 py-2.5 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors flex items-center gap-2"
                        >
                          <XCircle className="w-4 h-4" />
                          Disable
                        </button>
                        <div className="border-t border-[#e5e7eb] my-1"></div>
                        <button
                          onClick={() => {
                            setOpenActionMenu(null);
                            toast.success(`Book appointment with ${doctor.name}`);
                          }}
                          className="w-full px-4 py-2.5 text-left text-sm text-[#E0773B] hover:bg-[#fff7ed] transition-colors flex items-center gap-2"
                        >
                          <Calendar className="w-4 h-4" />
                          Book Appointment
                        </button>
                        <button
                          onClick={() => {
                            setOpenActionMenu(null);
                            toast.error(`Cancel appointment with ${doctor.name}`);
                          }}
                          className="w-full px-4 py-2.5 text-left text-sm text-[#dc2626] hover:bg-[#fef2f2] transition-colors flex items-center gap-2"
                        >
                          <CalendarX className="w-4 h-4" />
                          Cancel Appointment
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-[#6b7280]">Email:</span>
                    <p className="text-[#101828] truncate">{doctor.email}</p>
                  </div>
                  <div>
                    <span className="text-[#6b7280]">Phone:</span>
                    <p className="text-[#101828]">{doctor.phone}</p>
                  </div>
                  <div>
                    <span className="text-[#6b7280]">Experience:</span>
                    <p className="text-[#101828]">{doctor.experience} years</p>
                  </div>
                  <div>
                    <span className="text-[#6b7280]">ID:</span>
                    <p className="text-[#101828]">{doctor.id}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
