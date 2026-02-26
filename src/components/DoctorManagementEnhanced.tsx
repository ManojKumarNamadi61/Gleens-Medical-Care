import { useState } from 'react';
import { Search, Plus, LayoutGrid, List as ListIcon, Eye, Edit, Mail, Phone, Activity, Smartphone } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

interface DoctorManagementEnhancedProps {
  onAddDoctor?: () => void;
  onViewDoctor?: (doctorId: string) => void;
}

export default function DoctorManagementEnhanced({ onAddDoctor, onViewDoctor }: DoctorManagementEnhancedProps) {
  const { doctors } = useAppData();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = doctors.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-[#f9fafb] min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 md:mb-8 mt-16 lg:mt-0">
        <div>
          <h1 className="text-[#101828] mb-2">Doctor Management</h1>
          <p className="text-[#4a5565]">Manage all doctors and their profiles</p>
        </div>
        <button
          onClick={onAddDoctor}
          className="bg-[#E0773B] text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add New Doctor</span>
          <span className="sm:hidden">Add Doctor</span>
        </button>
      </div>

      {/* Search and View Toggle */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-4 md:p-6 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4a5565]" />
            <input
              type="text"
              placeholder="Search doctors by name, ID, or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
            />
          </div>
          <div className="flex gap-2 bg-[#f9fafb] p-1 rounded-lg self-start sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-[#E0773B] shadow-sm'
                  : 'text-[#4a5565] hover:text-[#101828]'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-[#E0773B] shadow-sm'
                  : 'text-[#4a5565] hover:text-[#101828]'
              }`}
            >
              <ListIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-xl border border-[#e5e7eb] p-4 md:p-6 hover:shadow-md transition-all"
            >
              {/* Doctor Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-[#FFF0EA] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl text-[#E0773B]">
                    {doctor.name.split(' ')[1]?.charAt(0) || 'D'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#101828] mb-1 truncate">{doctor.name}</h3>
                  <p className="text-sm text-[#4a5565] truncate">{doctor.specialization}</p>
                  <p className="text-xs text-[#4a5565] truncate">{doctor.qualification}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${
                    doctor.availability === 'Available' || doctor.availability === 'Busy'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {doctor.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Doctor Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-[#e5e7eb]">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#E0773B]" />
                  <div>
                    <p className="text-xs text-[#4a5565]">Experience</p>
                    <p className="text-sm text-[#101828]">{doctor.experience}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#E0773B]" />
                  <div>
                    <p className="text-xs text-[#4a5565]">Today</p>
                    <p className="text-sm text-[#101828]">{doctor.patientsToday || 0} patients</p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-[#4a5565]">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{doctor.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#4a5565]">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{doctor.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#4a5565]">
                  <Smartphone className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">App: {doctor.appLastActive || 'Never'}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => onViewDoctor?.(doctor.id)}
                  className="flex-1 bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#c96632] transition-colors text-sm flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  <span className="hidden sm:inline">View</span>
                </button>
                <button className="flex-1 bg-[#f9fafb] text-[#101828] px-4 py-2 rounded-lg hover:bg-[#e5e7eb] transition-colors text-sm flex items-center justify-center gap-2 border border-[#e5e7eb]">
                  <Edit className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-xl border border-[#e5e7eb] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
                  <tr>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Doctor</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Specialization</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Experience</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Contact</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Patients Today</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">App Status</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Status</th>
                    <th className="px-4 lg:px-6 py-4 text-left text-sm text-[#101828]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb]">
                  {filteredDoctors.map((doctor) => (
                    <tr key={doctor.id} className="hover:bg-[#f9fafb] transition-colors">
                      <td className="px-4 lg:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#FFF0EA] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm text-[#E0773B]">
                              {doctor.name.split(' ')[1]?.charAt(0) || 'D'}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm text-[#101828]">{doctor.name}</p>
                            <p className="text-xs text-[#4a5565]">{doctor.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 lg:px-6 py-4">
                        <p className="text-sm text-[#101828]">{doctor.specialization}</p>
                        <p className="text-xs text-[#4a5565]">{doctor.qualification}</p>
                      </td>
                      <td className="px-4 lg:px-6 py-4 text-sm text-[#4a5565]">{doctor.experience}</td>
                      <td className="px-4 lg:px-6 py-4">
                        <p className="text-sm text-[#101828]">{doctor.phone}</p>
                        <p className="text-xs text-[#4a5565] truncate max-w-[150px]">{doctor.email}</p>
                      </td>
                      <td className="px-4 lg:px-6 py-4 text-sm text-[#4a5565]">
                        {doctor.patientsToday || 0} / {doctor.totalPatients || 0}
                      </td>
                      <td className="px-4 lg:px-6 py-4">
                        <p className="text-xs text-[#4a5565]">{doctor.appLastActive || 'Never'}</p>
                      </td>
                      <td className="px-4 lg:px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${
                            doctor.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {doctor.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 lg:px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => onViewDoctor?.(doctor.id)}
                            className="text-[#E0773B] hover:text-[#c96632] transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-[#4a5565] hover:text-[#101828] transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-xl border border-[#e5e7eb] p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#FFF0EA] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg text-[#E0773B]">
                        {doctor.name.split(' ')[1]?.charAt(0) || 'D'}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[#101828]">{doctor.name}</h3>
                      <p className="text-sm text-[#4a5565]">{doctor.id}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      doctor.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {doctor.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-[#4a5565]">Specialization:</span>
                    <span className="text-[#101828]">{doctor.specialization}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4a5565]">Experience:</span>
                    <span className="text-[#101828]">{doctor.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4a5565]">Patients Today:</span>
                    <span className="text-[#101828]">{doctor.patientsToday || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4a5565]">App Active:</span>
                    <span className="text-[#101828]">{doctor.appLastActive || 'Never'}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onViewDoctor?.(doctor.id)}
                    className="flex-1 bg-[#E0773B] text-white py-2 rounded-lg hover:bg-[#c96632] transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Profile
                  </button>
                  <button className="flex-1 bg-[#f9fafb] text-[#101828] py-2 rounded-lg hover:bg-[#e5e7eb] transition-colors flex items-center justify-center gap-2 border border-[#e5e7eb]">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {filteredDoctors.length === 0 && (
        <div className="bg-white rounded-xl border border-[#e5e7eb] p-12 text-center">
          <p className="text-[#4a5565]">No doctors found matching your criteria</p>
        </div>
      )}
    </div>
  );
}