import { useState } from 'react';
import { Calendar, Download, FileText, Plus, MoreVertical, Filter, List, Grid, Search } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface DoctorListProps {
  onViewDoctor: (id: string) => void;
  onAddDoctor: () => void;
}

export default function DoctorList({ onViewDoctor, onAddDoctor }: DoctorListProps) {
  const { doctors } = useAppData();
  const [selectedTab, setSelectedTab] = useState<'all' | 'available' | 'busy' | 'offline'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null);

  // Filter doctors based on tab and search
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedTab === 'all') return matchesSearch;
    if (selectedTab === 'available') return matchesSearch && doctor.availability === 'Available';
    if (selectedTab === 'busy') return matchesSearch && doctor.availability === 'Busy';
    if (selectedTab === 'offline') return matchesSearch && doctor.availability === 'Offline';
    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    if (status === 'Available') return 'bg-[#d1fae5] text-[#065f46]';
    if (status === 'Busy') return 'bg-[#fef3c7] text-[#92400e]';
    return 'bg-[#fee2e2] text-[#991b1b]';
  };

  const handleAction = (action: string, doctorId: string, doctorName: string) => {
    setOpenActionMenu(null);
    
    switch (action) {
      case 'view':
        onViewDoctor(doctorId);
        break;
      case 'edit':
        toast.info(`Edit ${doctorName}`);
        break;
      case 'disable':
        toast.info(`Disable ${doctorName}`);
        break;
      case 'book':
        toast.info(`Book appointment with ${doctorName}`);
        break;
      case 'cancel':
        toast.info(`Cancel appointment with ${doctorName}`);
        break;
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 mt-16 lg:mt-0">
        <div>
          <h1 className="text-xl text-[#101828] mb-1">All Doctors</h1>
          <div className="flex items-center gap-2 text-sm text-[#4a5565]">
            <Calendar className="w-4 h-4" />
            <span>Last Update: Jan 2024-Oct 2024</span>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2 text-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export to CSV</span>
          </button>

          <button className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2 text-sm">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Generate Report</span>
          </button>

          <button 
            onClick={onAddDoctor}
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Doctor</span>
          </button>
        </div>
      </div>

      {/* Back Button and Tabs */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg text-[#101828]">All Doctors</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button className="p-2 text-[#E0773B] bg-[#fff7ed] rounded-lg">
                <List className="w-4 h-4" />
              </button>
              <button className="p-2 text-[#4a5565] hover:bg-[#f9fafb] rounded-lg">
                <Grid className="w-4 h-4" />
              </button>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] hover:border-[#E0773B] transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button 
              onClick={onAddDoctor}
              className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Doctor</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setSelectedTab('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTab === 'all'
                ? 'bg-[#00bc7d] text-white'
                : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
            }`}
          >
            All ({doctors.length})
          </button>
          <button
            onClick={() => setSelectedTab('available')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTab === 'available'
                ? 'bg-[#00bc7d] text-white'
                : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
            }`}
          >
            Available ({doctors.filter(d => d.availability === 'Available').length})
          </button>
          <button
            onClick={() => setSelectedTab('busy')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTab === 'busy'
                ? 'bg-[#00bc7d] text-white'
                : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
            }`}
          >
            Busy ({doctors.filter(d => d.availability === 'Busy').length})
          </button>
          <button
            onClick={() => setSelectedTab('offline')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTab === 'offline'
                ? 'bg-[#00bc7d] text-white'
                : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#00bc7d]'
            }`}
          >
            Offline ({doctors.filter(d => d.availability === 'Offline').length})
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#99a1af]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search doctors..."
            className="w-full pl-10 pr-4 py-2 border border-[#e5e7eb] rounded-lg text-sm text-[#001200] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
          />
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
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Doctor Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Specialization</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Fees</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Last Appointment</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Experience</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Availability / Timing</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#4a5565]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor, index) => (
                <motion.tr
                  key={doctor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                >
                  <td className="px-4 py-4">
                    <input type="checkbox" className="w-4 h-4 rounded border-[#e5e7eb]" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                        {doctor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-[#101828] font-medium">{doctor.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">{doctor.specialty}</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">${doctor.consultationFee}</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">10-02-1998</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">{doctor.experience}+ Years</td>
                  <td className="px-4 py-4 text-sm text-[#4a5565]">
                    {doctor.availability === 'Available' && 'Morning: 10:00 AM – 1:00 PM'}
                    {doctor.availability === 'Busy' && 'Evening: 5:00 PM – 8:00 PM'}
                    {doctor.availability === 'Offline' && 'Not available today'}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doctor.availability)}`}>
                      {doctor.availability}
                    </span>
                  </td>
                  <td className="px-4 py-4 relative">
                    <button
                      onClick={() => setOpenActionMenu(openActionMenu === doctor.id ? null : doctor.id)}
                      className="p-1 hover:bg-[#f9fafb] rounded-lg transition-colors"
                    >
                      <MoreVertical className="w-5 h-5 text-[#4a5565]" />
                    </button>

                    <AnimatePresence>
                      {openActionMenu === doctor.id && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#e5e7eb] rounded-lg shadow-lg z-10 py-1"
                        >
                          <button
                            onClick={() => handleAction('view', doctor.id, doctor.name)}
                            className="w-full px-4 py-2 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleAction('edit', doctor.id, doctor.name)}
                            className="w-full px-4 py-2 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleAction('disable', doctor.id, doctor.name)}
                            className="w-full px-4 py-2 text-left text-sm text-[#4a5565] hover:bg-[#f9fafb] transition-colors"
                          >
                            Disable
                          </button>
                          <div className="border-t border-[#e5e7eb] my-1"></div>
                          <button
                            onClick={() => handleAction('book', doctor.id, doctor.name)}
                            className="w-full px-4 py-2 text-left text-sm text-[#E0773B] hover:bg-[#f9fafb] transition-colors"
                          >
                            Book Appointment
                          </button>
                          <button
                            onClick={() => handleAction('cancel', doctor.id, doctor.name)}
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
            <button className="w-8 h-8 hover:bg-[#f9fafb] rounded-lg text-sm text-[#4a5565] transition-colors">32</button>
          </div>
          <button className="px-3 py-1 text-sm text-[#00bc7d] hover:text-[#059669] transition-colors font-medium">
            Next &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
