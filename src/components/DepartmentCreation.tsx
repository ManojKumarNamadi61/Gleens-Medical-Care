import { useState } from 'react';
import { X, ArrowLeft } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';

interface DepartmentCreationProps {
  onClose: () => void;
  onSuccess: () => void;
  departmentToEdit?: {
    id: string;
    name: string;
    description: string;
  };
}

export default function DepartmentCreation({ onClose, onSuccess, departmentToEdit }: DepartmentCreationProps) {
  const { addDepartment, updateDepartment } = useAppData();
  const [formData, setFormData] = useState({
    name: departmentToEdit?.name || '',
    description: departmentToEdit?.description || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (departmentToEdit) {
      // Update existing department
      updateDepartment(departmentToEdit.id, {
        name: formData.name,
        description: formData.description,
      });
      toast.success('Department updated successfully!');
    } else {
      // Create new department
      const departmentIcons = ['heart', 'brain', 'stethoscope', 'baby', 'eye', 'activity', 'bone', 'skin', 'woman', 'ear', 'mind'];
      const departmentColors = ['#FF6347', '#FFD700', '#FF4500', '#00FF7F', '#FF69B4', '#FFA07A', '#FF1493', '#FF69B4', '#FF69B4'];
      
      addDepartment({
        name: formData.name,
        description: formData.description,
        icon: departmentIcons[Math.floor(Math.random() * departmentIcons.length)],
        color: departmentColors[Math.floor(Math.random() * departmentColors.length)],
        staffCount: 0,
        patientsIn: 0,
        patientsOut: 0,
        monthlyRevenue: 0,
      });
      toast.success('Department created successfully!');
    }

    onSuccess();
    onClose();
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6 mt-16 lg:mt-0">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-[#6b7280] hover:text-[#101828] mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Departments</span>
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-6 bg-[#E0773B] rounded-full" />
            <h2 className="text-lg text-[#E0773B]">Departments</h2>
          </div>
          <h1 className="text-2xl md:text-3xl text-[#101828]">
            {departmentToEdit ? 'Edit Department' : 'Add New Department'}
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E5E7EB] p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#10b981] flex items-center justify-center text-white font-semibold">
              1
            </div>
            <h3 className="text-[#101828] font-medium">Department Details</h3>
          </div>

          <div className="space-y-5">
            {/* Department Name */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Department Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Department Name (e.g., Cardiology, Neurology)"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              />
            </div>

            {/* Department Description */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Department Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the department's services and specialties"
                rows={6}
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm resize-none"
                required
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-[#E5E7EB] rounded-lg text-[#101828] hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-[#E0773B] text-white rounded-lg hover:bg-[#C96632] transition-colors"
            >
              {departmentToEdit ? 'Update Department' : 'Add Department'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
