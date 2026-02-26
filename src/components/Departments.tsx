import { useState } from 'react';
import { Search, Plus, Heart, Brain, Stethoscope, Baby, Eye, Activity, MoreVertical, Users, TrendingUp } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

interface DepartmentsProps {
  onViewDepartment: (departmentId: string) => void;
  onCreateDepartment: () => void;
}

const departmentIcons: Record<string, any> = {
  heart: Heart,
  brain: Brain,
  stethoscope: Stethoscope,
  baby: Baby,
  eye: Eye,
  activity: Activity,
  bone: Activity,
  skin: Activity,
  woman: Users,
  ear: Activity,
  mind: Brain,
};

export default function Departments({ onViewDepartment, onCreateDepartment }: DepartmentsProps) {
  const { departments } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIconComponent = (iconName: string) => {
    return departmentIcons[iconName] || Activity;
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-[#f9fafb]">
      {/* Header */}
      <div className="mb-6 mt-16 lg:mt-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1 h-6 bg-[#E0773B] rounded-full" />
          <h2 className="text-lg text-[#E0773B]">Departments</h2>
        </div>
        <h1 className="text-2xl md:text-3xl text-[#101828] mb-4">All Department</h1>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-sm text-[#6b7280]">
            Last Update: Jan 2024-Oct 2024
          </div>
          <button
            onClick={onCreateDepartment}
            className="flex items-center gap-2 px-6 py-3 bg-[#E0773B] text-white rounded-lg hover:bg-[#C96632] transition-colors w-full md:w-auto justify-center"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Department</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
          <input
            type="text"
            placeholder="Search departments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
          />
        </div>
      </div>

      {/* Department Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDepartments.map((department) => {
          const IconComponent = getIconComponent(department.icon);
          
          return (
            <div
              key={department.id}
              className="bg-white rounded-2xl border border-[#E5E7EB] p-6 hover:shadow-lg transition-all cursor-pointer group"
              onClick={() => onViewDepartment(department.id)}
            >
              {/* Icon and Menu */}
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${department.color}15` }}
                >
                  <IconComponent 
                    className="w-7 h-7" 
                    style={{ color: department.color }}
                  />
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical className="w-5 h-5 text-[#6b7280]" />
                </button>
              </div>

              {/* Department Info */}
              <h3 className="text-[#101828] font-medium text-lg mb-2 group-hover:text-[#E0773B] transition-colors">
                {department.name}
              </h3>
              <p className="text-[#6b7280] text-sm mb-4 line-clamp-2">
                {department.description}
              </p>

              {/* Staff Avatars */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-[#E0773B] to-[#C96632] flex items-center justify-center text-white text-xs font-medium"
                    >
                      {department.headName?.charAt(0) || 'D'}
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-[#10b981] flex items-center justify-center text-white text-xs font-medium">
                    +{(department.staffCount || 10) - 3}
                  </div>
                </div>
                <button className="text-[#E0773B] text-sm hover:underline">
                  See Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDepartments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#6b7280] text-lg">No departments found</p>
        </div>
      )}
    </div>
  );
}
