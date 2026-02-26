import { useState } from 'react';
import { FileText, Calendar, User, AlertCircle, Save, X, ChevronDown } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';

interface CreateCaseProps {
  onComplete: () => void;
}

export default function CreateCase({ onComplete }: CreateCaseProps) {
  const { patients, doctors, appointments, addCase } = useAppData();
  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    appointmentId: '',
    symptoms: '',
    diagnosis: '',
    treatmentPlan: '',
    notes: '',
    status: 'Open' as 'Open' | 'Ongoing' | 'Closed',
    priority: 'Medium' as 'Low' | 'Medium' | 'High' | 'Critical',
    admitDate: new Date().toISOString().split('T')[0],
    dischargeDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.patientId || !formData.doctorId || !formData.symptoms) {
      toast.error('Please fill in all required fields');
      return;
    }

    const patient = patients.find(p => p.id === formData.patientId);
    const doctor = doctors.find(d => d.id === formData.doctorId);

    if (!patient || !doctor) {
      toast.error('Invalid patient or doctor selected');
      return;
    }

    addCase({
      patientId: formData.patientId,
      patientName: patient.name,
      doctorId: formData.doctorId,
      doctorName: doctor.name,
      appointmentId: formData.appointmentId || undefined,
      symptoms: formData.symptoms,
      diagnosis: formData.diagnosis,
      treatmentPlan: formData.treatmentPlan,
      notes: formData.notes,
      status: formData.status,
      priority: formData.priority,
      admitDate: formData.admitDate,
      dischargeDate: formData.dischargeDate || undefined,
      labOrders: [],
      billingEntries: [],
      updates: [{
        id: 'CU-001',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        type: 'status_change',
        title: 'Case Created',
        description: `Case opened with status: ${formData.status}`,
        updatedBy: doctor.name
      }]
    });

    toast.success('Case created successfully!');
    onComplete();
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const priorityColors = {
    Low: 'bg-[#10b981] text-white',
    Medium: 'bg-[#f59e0b] text-white',
    High: 'bg-[#E0773B] text-white',
    Critical: 'bg-[#dc2626] text-white'
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 mt-16 lg:mt-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-[#101828] mb-1">Create New Case</h1>
            <p className="text-[#6b7280] text-sm">Record patient case and medical details</p>
          </div>
          <button
            onClick={onComplete}
            className="text-[#6b7280] hover:text-[#101828] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-full">
        <div className="bg-white rounded-xl border border-[#e5e7eb] p-6 md:p-8 space-y-6">
          {/* Patient & Doctor Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Patient <span className="text-[#dc2626]\">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none z-10" />
                <select
                  value={formData.patientId}
                  onChange={(e) => handleChange('patientId', e.target.value)}
                  required
                  className="w-full pl-10 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                >
                  <option value="">Select Patient</option>
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>
                      {patient.name} ({patient.id})
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Doctor <span className="text-[#dc2626]\">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none z-10" />
                <select
                  value={formData.doctorId}
                  onChange={(e) => handleChange('doctorId', e.target.value)}
                  required
                  className="w-full pl-10 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                >
                  <option value="">Select Doctor</option>
                  {doctors.map(doctor => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Appointment (Optional) */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Related Appointment (Optional)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none z-10" />
              <select
                value={formData.appointmentId}
                onChange={(e) => handleChange('appointmentId', e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
              >
                <option value="">No Appointment</option>
                {appointments.map(apt => (
                  <option key={apt.id} value={apt.id}>
                    {apt.id} - {apt.patientName} ({apt.date} {apt.time})
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
            </div>
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Status <span className="text-[#dc2626]\">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  required
                  className="w-full px-4 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                >
                  <option value="Open">Open</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Closed">Closed</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Priority <span className="text-[#dc2626]\">*</span>
              </label>
              <div className="flex gap-2">
                {(['Low', 'Medium', 'High', 'Critical'] as const).map(priority => (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => handleChange('priority', priority)}
                    className={`flex-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      formData.priority === priority
                        ? priorityColors[priority]
                        : 'bg-[#f9fafb] text-[#6b7280] border border-[#e5e7eb]'
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Admit Date <span className="text-[#dc2626]\">*</span>
              </label>
              <input
                type="date"
                value={formData.admitDate}
                onChange={(e) => handleChange('admitDate', e.target.value)}
                required
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Discharge Date (Optional)
              </label>
              <input
                type="date"
                value={formData.dischargeDate}
                onChange={(e) => handleChange('dischargeDate', e.target.value)}
                min={formData.admitDate}
                placeholder="dd-mm-yyyy"
                className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Symptoms */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Symptoms <span className="text-[#dc2626]\">*</span>
            </label>
            <textarea
              value={formData.symptoms}
              onChange={(e) => handleChange('symptoms', e.target.value)}
              required
              rows={3}
              placeholder="Describe patient symptoms..."
              className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
            />
          </div>

          {/* Diagnosis */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Diagnosis
            </label>
            <textarea
              value={formData.diagnosis}
              onChange={(e) => handleChange('diagnosis', e.target.value)}
              rows={3}
              placeholder="Enter diagnosis..."
              className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
            />
          </div>

          {/* Treatment Plan */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Treatment Plan
            </label>
            <textarea
              value={formData.treatmentPlan}
              onChange={(e) => handleChange('treatmentPlan', e.target.value)}
              rows={4}
              placeholder="Outline treatment plan..."
              className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              rows={3}
              placeholder="Any additional notes..."
              className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4 border-t border-[#e5e7eb]">
            <button
              type="submit"
              className="flex-1 bg-[#E0773B] text-white px-6 py-3 rounded-lg hover:bg-[#c96632] transition-colors flex items-center justify-center gap-2 font-medium"
            >
              <Save className="w-5 h-5" />
              Create Case
            </button>
            <button
              type="button"
              onClick={onComplete}
              className="flex-1 bg-white text-[#6b7280] px-6 py-3 rounded-lg border border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}