import { useState } from 'react';
import { Search, Filter, Download, Eye, UserPlus, MoreVertical, Grid, List, Edit, Trash2 } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

interface PatientListProps {
  onViewProfile: (id: string) => void;
  onAddPatient: () => void;
}

export default function PatientList({ onViewProfile, onAddPatient }: PatientListProps) {
  const { patients } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null);

  // Calculate tab counts
  const allCount = patients.length;
  const oldCount = patients.filter(p => p.age > 60).length;
  const newCount = patients.filter(p => {
    const visitDate = new Date(p.lastVisit);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return visitDate >= thirtyDaysAgo;
  }).length;
  const inactiveCount = patients.filter(p => p.status === 'inactive').length;

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm);
    
    let matchesTab = true;
    if (activeTab === 'old') {
      matchesTab = patient.age > 60;
    } else if (activeTab === 'new') {
      const visitDate = new Date(patient.lastVisit);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      matchesTab = visitDate >= thirtyDaysAgo;
    } else if (activeTab === 'inactive') {
      matchesTab = patient.status === 'inactive';
    }
    
    return matchesSearch && matchesTab;
  });

  // Export Data function
  const handleExportData = () => {
    try {
      const headers = ['Patient ID', 'Name', 'Last Appointment', 'Age', 'Date of Birth', 'Gender', 'Diagnosis', 'Status'];
      
      const csvRows = filteredPatients.map(patient => [
        patient.id,
        patient.name,
        patient.lastVisit,
        patient.age,
        patient.dateOfBirth || 'N/A',
        patient.gender,
        patient.diagnosis || 'General Medicine',
        patient.status
      ]);
      
      const csvContent = [
        headers.join(','),
        ...csvRows.map(row => row.map(cell => `"${cell}"`).join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `patients_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Patient data exported successfully!');
    } catch (error) {
      toast.error('Failed to export data');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'stable':
        return 'bg-[#3b82f6]/10 text-[#3b82f6]';
      case 'critical':
        return 'bg-[#ef4444]/10 text-[#ef4444]';
      case 'mild':
        return 'bg-[#10b981]/10 text-[#10b981]';
      case 'active':
        return 'bg-[#10b981]/10 text-[#10b981]';
      default:
        return 'bg-[#6b7280]/10 text-[#6b7280]';
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 lg:ml-0 ml-0 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 mt-16 lg:mt-0">
        <div className="flex items-center gap-3">
          <button className="lg:hidden p-2 hover:bg-[#f9fafb] rounded-lg transition-colors">
            <svg className="w-5 h-5 text-[#4a5565]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h1 className="text-xl text-[#101828]">All Patients</h1>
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

          <button 
            className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2"
            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>

          <button 
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2" 
            onClick={onAddPatient}
          >
            <UserPlus className="w-4 h-4" />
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
          All ({allCount})
        </button>
        <button
          onClick={() => setActiveTab('old')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'old'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Old ({oldCount})
        </button>
        <button
          onClick={() => setActiveTab('new')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'new'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          New ({newCount})
        </button>
        <button
          onClick={() => setActiveTab('inactive')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
            activeTab === 'inactive'
              ? 'bg-[#10b981] text-white'
              : 'bg-white border border-[#e5e7eb] text-[#4a5565] hover:border-[#10b981]'
          }`}
        >
          Inactive ({inactiveCount})
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#99a1af]" />
        <input
          type="text"
          placeholder="Search Patient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
        />
      </div>

      {/* Patient Table - Desktop */}
      <div className="hidden md:block bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Name</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Last appointment</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Age</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Date of birth</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Gender</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Diagnosis</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Status</span>
                </th>
                <th className="px-6 py-4 text-left">
                  <span className="text-xs text-[#6b7280] font-medium uppercase tracking-wider">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {filteredPatients.map((patient, idx) => {
                const initials = patient.name.split(' ').map(n => n[0]).join('');
                const statusLabel = patient.status === 'active' ? 'Stable' : patient.status === 'inactive' ? 'Critical' : 'Mild';
                
                return (
                  <motion.tr
                    key={patient.id}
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
                          {patient.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{patient.lastVisit}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{patient.age}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{patient.dateOfBirth || '10-02-1998'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{patient.gender}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">{patient.diagnosis || 'Diabetes'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(statusLabel)}`}>
                        {statusLabel}
                      </span>
                    </td>
                    <td className="px-6 py-4 relative">
                      <button
                        onClick={() => setOpenActionMenu(openActionMenu === patient.id ? null : patient.id)}
                        className="text-[#6b7280] hover:text-[#E0773B] transition-colors"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      <AnimatePresence>
                        {openActionMenu === patient.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#e5e7eb] rounded-lg shadow-lg z-10 py-1"
                          >
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                onViewProfile(patient.id);
                              }}
                              className="w-full px-4 py-2 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors"
                            >
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                toast.info(`Edit ${patient.name}`);
                              }}
                              className="w-full px-4 py-2 text-left text-sm text-[#101828] hover:bg-[#f9fafb] transition-colors"
                            >
                              Edit Patient
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionMenu(null);
                                toast.error(`Delete ${patient.name}`);
                              }}
                              className="w-full px-4 py-2 text-left text-sm text-[#dc2626] hover:bg-[#f9fafb] transition-colors"
                            >
                              Delete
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

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#6b7280]">No patients found matching your criteria</p>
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
            <span className="px-2 text-[#6b7280]">...</span>
            <button className="w-8 h-8 hover:bg-[#f9fafb] text-[#6b7280] rounded-lg text-sm transition-colors">
              32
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
            Showing {Math.min(10, filteredPatients.length)} to {Math.min(10, filteredPatients.length)} of {filteredPatients.length} entries
          </span>
          <button 
            onClick={handleExportData}
            className="text-[#10b981] hover:text-[#059669] font-medium transition-colors flex items-center gap-1"
          >
            Show All
          </button>
        </div>
      </div>

      {/* Patient Cards - Mobile */}
      <div className="md:hidden space-y-4">
        {filteredPatients.map((patient, idx) => {
          const initials = patient.name.split(' ').map(n => n[0]).join('');
          const statusLabel = patient.status === 'active' ? 'Stable' : patient.status === 'inactive' ? 'Critical' : 'Mild';
          
          return (
            <motion.div
              key={patient.id}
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
                    <h3 className="text-[#101828] font-medium">{patient.name}</h3>
                    <p className="text-xs text-[#6b7280]">{patient.id}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(statusLabel)}`}>
                  {statusLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                <div>
                  <span className="text-[#6b7280] block mb-1">Age</span>
                  <span className="text-[#101828]">{patient.age}</span>
                </div>
                <div>
                  <span className="text-[#6b7280] block mb-1">Gender</span>
                  <span className="text-[#101828]">{patient.gender}</span>
                </div>
                <div>
                  <span className="text-[#6b7280] block mb-1">Last Visit</span>
                  <span className="text-[#101828]">{patient.lastVisit}</span>
                </div>
                <div>
                  <span className="text-[#6b7280] block mb-1">Diagnosis</span>
                  <span className="text-[#101828]">{patient.diagnosis || 'Diabetes'}</span>
                </div>
              </div>

              <button
                onClick={() => onViewProfile(patient.id)}
                className="w-full bg-[#E0773B] text-white py-2 rounded-lg hover:bg-[#c96632] transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                View Profile
              </button>
            </motion.div>
          );
        })}

        {filteredPatients.length === 0 && (
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-12 text-center">
            <p className="text-[#6b7280]">No patients found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}