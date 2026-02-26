import { useState } from 'react';
import { Calendar, Download, Plus, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';

interface DepartmentListProps {
  onViewDepartment: (id: string) => void;
  onAddDepartment: () => void;
}

export default function DepartmentList({ onViewDepartment, onAddDepartment }: DepartmentListProps) {
  const [departments] = useState([
    {
      id: 'D-001',
      name: 'Cardiology',
      icon: '❤️',
      description: 'Focuses on diagnosis and treatment of heart-related conditions, arrhythmias, and cardiovascular diseases.',
      bgColor: 'bg-[#fee2e2]',
      iconColor: 'text-[#dc2626]',
      doctors: [
        { id: 'DR-001', name: 'Dr. Sarah Johnson', image: null },
        { id: 'DR-002', name: 'Dr. Michael Chen', image: null }
      ]
    },
    {
      id: 'D-002',
      name: 'Neurology',
      icon: '🧠',
      description: 'Provides expert care for brain, spine, and nerve disorders including stroke, epilepsy, and neurodegenerative diseases.',
      bgColor: 'bg-[#fef3c7]',
      iconColor: 'text-[#f59e0b]',
      doctors: [
        { id: 'DR-003', name: 'Dr. Emily Brown', image: null },
        { id: 'DR-004', name: 'Dr. James Wilson', image: null }
      ]
    },
    {
      id: 'D-003',
      name: 'Pediatrics',
      icon: '👶',
      description: 'Delivers medical care for infants, children, and adolescents from birth to young adulthood.',
      bgColor: 'bg-[#fee2e2]',
      iconColor: 'text-[#dc2626]',
      doctors: [
        { id: 'DR-005', name: 'Dr. Lisa Anderson', image: null },
        { id: 'DR-006', name: 'Dr. Robert Davis', image: null }
      ]
    },
    {
      id: 'D-004',
      name: 'Dermatology',
      icon: '💊',
      description: 'Offers treatments for skin conditions, cosmetic dermatology, and skincare management.',
      bgColor: 'bg-[#fed7aa]',
      iconColor: 'text-[#ea580c]',
      doctors: [
        { id: 'DR-007', name: 'Dr. Anna Martinez', image: null },
        { id: 'DR-008', name: 'Dr. David Lee', image: null }
      ]
    },
    {
      id: 'D-005',
      name: 'Gynecology',
      icon: '🩺',
      description: 'Cares for issues related to menstruation, fertility, pregnancy, and menopause.',
      bgColor: 'bg-[#fef3c7]',
      iconColor: 'text-[#f59e0b]',
      doctors: [
        { id: 'DR-009', name: 'Dr. Maria Garcia', image: null },
        { id: 'DR-010', name: 'Dr. Jennifer Taylor', image: null }
      ]
    },
    {
      id: 'D-006',
      name: 'Radiology',
      icon: '📋',
      description: 'Performs diagnostic imaging tests like X-rays, MRIs, CT scans, and ultrasounds.',
      bgColor: 'bg-[#fed7aa]',
      iconColor: 'text-[#ea580c]',
      doctors: [
        { id: 'DR-011', name: 'Dr. Thomas White', image: null },
        { id: 'DR-012', name: 'Dr. Patricia Harris', image: null }
      ]
    },
    {
      id: 'D-007',
      name: 'Orthopaedics',
      icon: '🦴',
      description: 'Specializes in injuries and disorders of the skeletal system and associated muscles, joints, and ligaments.',
      bgColor: 'bg-[#fed7aa]',
      iconColor: 'text-[#ea580c]',
      doctors: [
        { id: 'DR-013', name: 'Dr. John Miller', image: null },
        { id: 'DR-014', name: 'Dr. Susan Clark', image: null }
      ]
    },
    {
      id: 'D-008',
      name: 'Gastroenterology',
      icon: '🔬',
      description: 'Provides treats disorders of the stomach, intestines, liver, and pancreas.',
      bgColor: 'bg-[#fef3c7]',
      iconColor: 'text-[#f59e0b]',
      doctors: [
        { id: 'DR-015', name: 'Dr. Richard Lewis', image: null },
        { id: 'DR-016', name: 'Dr. Karen Walker', image: null }
      ]
    },
    {
      id: 'D-009',
      name: 'General Medicine',
      icon: '🏥',
      description: 'Manages routine checkups, chronic conditions, and preventive healthcare.',
      bgColor: 'bg-[#fed7aa]',
      iconColor: 'text-[#ea580c]',
      doctors: [
        { id: 'DR-017', name: 'Dr. Daniel Moore', image: null },
        { id: 'DR-018', name: 'Dr. Nancy Young', image: null }
      ]
    }
  ]);

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 mt-16 lg:mt-0">
        <div>
          <h1 className="text-xl text-[#101828] mb-1">All Department</h1>
          <div className="flex items-center gap-2 text-sm text-[#4a5565]">
            <Calendar className="w-4 h-4" />
            <span>Last Update: Jan 2024-Oct 2024</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export to CSV</span>
          </button>

          <button 
            onClick={onAddDepartment}
            className="bg-[#E0773B] hover:bg-[#c96632] text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add New Department</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept, idx) => (
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white border border-[#e5e7eb] rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer group"
            onClick={() => onViewDepartment(dept.id)}
          >
            {/* Header with Icon and Menu */}
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${dept.bgColor} rounded-lg flex items-center justify-center text-2xl`}>
                {dept.icon}
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-[#f9fafb] rounded-lg"
              >
                <MoreVertical className="w-5 h-5 text-[#4a5565]" />
              </button>
            </div>

            {/* Department Name */}
            <h3 className="text-[#101828] font-medium text-lg mb-2">{dept.name}</h3>

            {/* Description */}
            <p className="text-[#4a5565] text-sm mb-4 line-clamp-2">
              {dept.description}
            </p>

            {/* Doctors */}
            <div className="flex items-center justify-between">
              <div className="flex items-center -space-x-2">
                {dept.doctors.slice(0, 3).map((doctor, index) => (
                  <div
                    key={doctor.id}
                    className="w-8 h-8 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white"
                  >
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </div>
                ))}
                {dept.doctors.length > 3 && (
                  <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white">
                    +{dept.doctors.length - 3}
                  </div>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDepartment(dept.id);
                }}
                className="text-[#00bc7d] text-sm font-medium hover:text-[#059669] transition-colors"
              >
                See Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
