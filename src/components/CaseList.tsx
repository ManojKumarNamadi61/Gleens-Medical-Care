import { useState } from 'react';
import { Search, Plus, FileText, Eye, Filter, Calendar } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { motion } from 'motion/react';

interface CaseListProps {
  onCreateCase: () => void;
  onViewCase: (caseId: string) => void;
}

export default function CaseList({ onCreateCase, onViewCase }: CaseListProps) {
  const { cases } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Filter cases
  const filteredCases = cases.filter(medicalCase => {
    const matchesSearch = 
      medicalCase.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicalCase.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicalCase.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicalCase.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || medicalCase.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || medicalCase.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Calculate stats
  const totalCases = cases.length;
  const openCases = cases.filter(c => c.status === 'Open').length;
  const ongoingCases = cases.filter(c => c.status === 'Ongoing').length;
  const closedCases = cases.filter(c => c.status === 'Closed').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-[#3b82f6] text-white';
      case 'Ongoing':
        return 'bg-[#f59e0b] text-white';
      case 'Closed':
        return 'bg-[#10b981] text-white';
      default:
        return 'bg-[#e5e7eb] text-[#6b7280]';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Low':
        return 'bg-[#10b981] text-white';
      case 'Medium':
        return 'bg-[#f59e0b] text-white';
      case 'High':
        return 'bg-[#E0773B] text-white';
      case 'Critical':
        return 'bg-[#dc2626] text-white';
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
            <h1 className="text-2xl md:text-3xl text-[#101828] mb-1">Case Management</h1>
            <p className="text-[#6b7280] text-sm">Track and manage patient cases</p>
          </div>
          <button
            onClick={onCreateCase}
            className="bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2 w-fit"
          >
            <Plus className="w-5 h-5" />
            Create New Case
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 rounded-xl border border-[#e5e7eb]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#E0773B] bg-opacity-10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#E0773B]" />
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Total Cases</p>
              <p className="text-2xl text-[#101828] font-semibold">{totalCases}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-4 rounded-xl border border-[#e5e7eb]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3b82f6] bg-opacity-10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#3b82f6]" />
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Open Cases</p>
              <p className="text-2xl text-[#101828] font-semibold">{openCases}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-4 rounded-xl border border-[#e5e7eb]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f59e0b] bg-opacity-10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#f59e0b]" />
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Ongoing</p>
              <p className="text-2xl text-[#101828] font-semibold">{ongoingCases}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-4 rounded-xl border border-[#e5e7eb]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#10b981] bg-opacity-10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Closed</p>
              <p className="text-2xl text-[#101828] font-semibold">{closedCases}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden">
        {/* Filters */}
        <div className="border-b border-[#e5e7eb]">
          <div className="flex flex-col gap-4 p-4 md:p-6">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
              <input
                type="text"
                placeholder="Search by patient, doctor, case ID, or diagnosis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#6b7280]" />
                <span className="text-sm text-[#6b7280]">Status:</span>
              </div>
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-[#E0773B] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('Open')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === 'Open'
                    ? 'bg-[#3b82f6] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Open
              </button>
              <button
                onClick={() => setStatusFilter('Ongoing')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === 'Ongoing'
                    ? 'bg-[#f59e0b] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Ongoing
              </button>
              <button
                onClick={() => setStatusFilter('Closed')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === 'Closed'
                    ? 'bg-[#10b981] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Closed
              </button>

              <div className="w-px h-6 bg-[#e5e7eb] mx-2"></div>

              <span className="text-sm text-[#6b7280]">Priority:</span>
              <button
                onClick={() => setPriorityFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  priorityFilter === 'all'
                    ? 'bg-[#E0773B] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setPriorityFilter('Critical')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  priorityFilter === 'Critical'
                    ? 'bg-[#dc2626] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                Critical
              </button>
              <button
                onClick={() => setPriorityFilter('High')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  priorityFilter === 'High'
                    ? 'bg-[#E0773B] text-white'
                    : 'bg-[#f9fafb] text-[#6b7280] hover:bg-[#e5e7eb]'
                }`}
              >
                High
              </button>
            </div>
          </div>
        </div>

        {/* Table - Desktop */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
              <tr>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Case ID
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Doctor
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Diagnosis
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Admit Date
                </th>
                <th className="px-6 py-4 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb] bg-white">
              {filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-[#6b7280]">
                    No cases found
                  </td>
                </tr>
              ) : (
                filteredCases.map((medicalCase) => (
                  <tr
                    key={medicalCase.id}
                    className="hover:bg-[#f9fafb] transition-colors cursor-pointer"
                    onClick={() => onViewCase(medicalCase.id)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-[#101828] font-medium">
                        {medicalCase.id}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-[#101828] font-medium">
                          {medicalCase.patientName}
                        </div>
                        <div className="text-xs text-[#6b7280]">
                          {medicalCase.patientId}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-[#101828]">
                        {medicalCase.doctorName}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#6b7280]">
                        {medicalCase.diagnosis || 'Pending diagnosis'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(medicalCase.status)}`}>
                        {medicalCase.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(medicalCase.priority)}`}>
                        {medicalCase.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-sm text-[#6b7280]">
                        <Calendar className="w-4 h-4" />
                        {medicalCase.admitDate}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewCase(medicalCase.id);
                        }}
                        className="text-[#E0773B] hover:text-[#c96632] transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-[#e5e7eb]">
          {filteredCases.length === 0 ? (
            <div className="p-8 text-center text-[#6b7280]">
              No cases found
            </div>
          ) : (
            filteredCases.map((medicalCase) => (
              <div
                key={medicalCase.id}
                onClick={() => onViewCase(medicalCase.id)}
                className="p-4 hover:bg-[#f9fafb] transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-[#101828] font-medium mb-1">{medicalCase.id}</h4>
                    <p className="text-sm text-[#6b7280]">{medicalCase.patientName}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(medicalCase.status)}`}>
                      {medicalCase.status}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(medicalCase.priority)}`}>
                      {medicalCase.priority}
                    </span>
                  </div>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="text-[#6b7280]">
                    <span className="font-medium">Doctor:</span> {medicalCase.doctorName}
                  </p>
                  <p className="text-[#6b7280]">
                    <span className="font-medium">Diagnosis:</span> {medicalCase.diagnosis || 'Pending'}
                  </p>
                  <p className="text-[#6b7280]">
                    <span className="font-medium">Admit Date:</span> {medicalCase.admitDate}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
