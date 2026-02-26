import { Search, Filter, Phone, Mail, Clock, DollarSign, Calendar, MoreVertical, Grid, List } from 'lucide-react';
import { useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { motion } from 'motion/react';

export default function DoctorDirectory() {
  const { doctors } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  const departments = [...new Set(doctors.map(d => d.specialization))];

  // Calculate tab counts
  const allCount = doctors.length;
  const availableCount = doctors.filter(d => d.availability === 'Available').length;
  const onLeaveCount = doctors.filter(d => d.availability === 'On Leave').length;

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = 
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesTab = true;
    if (activeTab === 'available') {
      matchesTab = doctor.availability === 'Available';
    } else if (activeTab === 'leave') {
      matchesTab = doctor.availability === 'On Leave';
    }
    
    return matchesSearch && matchesTab;
  });

  const getAvailabilityColor = (availability: string) => {
    return availability === 'Available' 
      ? 'bg-[#10b981]/10 text-[#10b981]'
      : 'bg-[#ef4444]/10 text-[#ef4444]';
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
          <h1 className="text-xl text-[#101828]">All Doctors</h1>
        </div>

        <div className="flex items-center gap-3">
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
          All ({allCount})
        </button>
        <button
          onClick={() => setActiveTab('available')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'available'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Available ({availableCount})
        </button>
        <button
          onClick={() => setActiveTab('leave')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'leave'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          On Leave ({onLeaveCount})
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#99a1af]" />
        <input
          type="text"
          placeholder="Search Doctor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
        />
      </div>

      {/* Doctor Table - Desktop */}
      <div className="hidden md:block bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Name</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Specialization</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Experience</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Contact</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">OPD Timings</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Availability</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {filteredDoctors.map((doctor, idx) => {
                const initials = doctor.name.split(' ').map(n => n[0]).join('');
                
                return (
                  <motion.tr
                    key={doctor.id}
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
                        <div>
                          <div className="text-sm text-[#101828] font-medium group-hover:text-[#E0773B] transition-colors">
                            {doctor.name}
                          </div>
                          <div className="text-xs text-[#6b7280]">{doctor.qualification}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{doctor.specialization}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{doctor.experience}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-[#6b7280]">
                        <div className="flex items-center gap-1 mb-1">
                          <Phone className="w-3 h-3" />
                          {doctor.phone}
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          <Mail className="w-3 h-3" />
                          {doctor.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{doctor.opdTimings}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(doctor.availability)}`}>
                        {doctor.availability}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-[#6b7280] hover:text-[#E0773B] transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#6b7280]">No doctors found matching your criteria</p>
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
            Showing {Math.min(10, filteredDoctors.length)} to {Math.min(10, filteredDoctors.length)} of {filteredDoctors.length} entries
          </span>
          <button className="text-[#10b981] hover:text-[#059669] font-medium transition-colors">
            Show All
          </button>
        </div>
      </div>

      {/* Doctor Cards - Mobile */}
      <div className="md:hidden space-y-4">
        {filteredDoctors.map((doctor, idx) => {
          const initials = doctor.name.split(' ').map(n => n[0]).join('');
          
          return (
            <motion.div
              key={doctor.id}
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
                    <h3 className="text-[#101828] font-medium">{doctor.name}</h3>
                    <p className="text-xs text-[#6b7280]">{doctor.specialization}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(doctor.availability)}`}>
                  {doctor.availability}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                <div>
                  <span className="text-[#6b7280] block mb-1">Experience</span>
                  <span className="text-[#101828]">{doctor.experience}</span>
                </div>
                <div>
                  <span className="text-[#6b7280] block mb-1">Fee</span>
                  <span className="text-[#101828]">{doctor.consultationFee}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#6b7280] block mb-1">OPD Timings</span>
                  <span className="text-[#101828]">{doctor.opdTimings}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-[#E0773B] text-white py-2 rounded-lg hover:bg-[#c96632] transition-colors text-sm">
                  Book
                </button>
                <button className="flex-1 bg-[#f9fafb] text-[#101828] py-2 rounded-lg hover:bg-[#e5e7eb] transition-colors text-sm border border-[#e5e7eb]">
                  Schedule
                </button>
              </div>
            </motion.div>
          );
        })}

        {filteredDoctors.length === 0 && (
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-12 text-center">
            <p className="text-[#6b7280]">No doctors found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
