import { useState } from 'react';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  AlertCircle, 
  FileText, 
  Activity,
  Plus,
  Edit,
  X,
  Clock,
  CheckCircle,
  Save
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';

interface CaseDetailsProps {
  caseId: string;
  onBack: () => void;
}

export default function CaseDetails({ caseId, onBack }: CaseDetailsProps) {
  const { getCaseById, updateCase, addCaseUpdate } = useAppData();
  const medicalCase = getCaseById(caseId);
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [newStatus, setNewStatus] = useState<'Open' | 'Ongoing' | 'Closed'>('Open');
  const [isAddingUpdate, setIsAddingUpdate] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    type: 'note' as 'note' | 'lab_order' | 'billing' | 'status_change' | 'diagnosis' | 'treatment',
    title: '',
    description: '',
  });

  if (!medicalCase) {
    return (
      <div className="min-h-screen bg-[#f9fafb] p-4 md:p-6 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#6b7280] mb-4">Case not found</p>
          <button
            onClick={onBack}
            className="text-[#E0773B] hover:text-[#c96632] transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const handleStatusChange = () => {
    updateCase(caseId, { status: newStatus });
    addCaseUpdate(caseId, {
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: 'status_change',
      title: 'Status Updated',
      description: `Case status changed to ${newStatus}`,
      updatedBy: medicalCase.doctorName
    });
    setIsEditingStatus(false);
    toast.success(`Case status updated to ${newStatus}`);
  };

  const handleAddUpdate = () => {
    if (!updateForm.title || !updateForm.description) {
      toast.error('Please fill in all fields');
      return;
    }

    addCaseUpdate(caseId, {
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: updateForm.type,
      title: updateForm.title,
      description: updateForm.description,
      updatedBy: medicalCase.doctorName
    });

    setUpdateForm({ type: 'note', title: '', description: '' });
    setIsAddingUpdate(false);
    toast.success('Update added successfully');
  };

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

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'note':
        return <FileText className="w-4 h-4" />;
      case 'lab_order':
        return <Activity className="w-4 h-4" />;
      case 'billing':
        return <FileText className="w-4 h-4" />;
      case 'status_change':
        return <CheckCircle className="w-4 h-4" />;
      case 'diagnosis':
        return <AlertCircle className="w-4 h-4" />;
      case 'treatment':
        return <Activity className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getUpdateColor = (type: string) => {
    switch (type) {
      case 'note':
        return 'bg-[#6b7280]';
      case 'lab_order':
        return 'bg-[#8b5cf6]';
      case 'billing':
        return 'bg-[#10b981]';
      case 'status_change':
        return 'bg-[#3b82f6]';
      case 'diagnosis':
        return 'bg-[#E0773B]';
      case 'treatment':
        return 'bg-[#f59e0b]';
      default:
        return 'bg-[#6b7280]';
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 mt-16 lg:mt-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#6b7280] hover:text-[#101828] transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Cases</span>
        </button>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl text-[#101828] mb-1">Case Details</h1>
            <p className="text-[#6b7280] text-sm">{medicalCase.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-4 py-2 rounded-lg text-sm font-medium ${getStatusColor(medicalCase.status)}`}>
              {medicalCase.status}
            </span>
            <span className={`px-4 py-2 rounded-lg text-sm font-medium ${getPriorityColor(medicalCase.priority)}`}>
              {medicalCase.priority} Priority
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient & Doctor Info */}
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-6">
            <h2 className="text-lg text-[#101828] font-semibold mb-4">Case Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-[#6b7280]" />
                  <span className="text-sm text-[#6b7280]">Patient</span>
                </div>
                <p className="text-[#101828] font-medium">{medicalCase.patientName}</p>
                <p className="text-sm text-[#6b7280]">{medicalCase.patientId}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-[#6b7280]" />
                  <span className="text-sm text-[#6b7280]">Doctor</span>
                </div>
                <p className="text-[#101828] font-medium">{medicalCase.doctorName}</p>
                <p className="text-sm text-[#6b7280]">{medicalCase.doctorId}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#6b7280]" />
                  <span className="text-sm text-[#6b7280]">Admit Date</span>
                </div>
                <p className="text-[#101828] font-medium">{medicalCase.admitDate}</p>
              </div>
              {medicalCase.dischargeDate && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-[#6b7280]" />
                    <span className="text-sm text-[#6b7280]">Discharge Date</span>
                  </div>
                  <p className="text-[#101828] font-medium">{medicalCase.dischargeDate}</p>
                </div>
              )}
            </div>
          </div>

          {/* Medical Details */}
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-6 space-y-4">
            <h2 className="text-lg text-[#101828] font-semibold">Medical Details</h2>
            
            <div>
              <h3 className="text-sm text-[#6b7280] mb-2">Symptoms</h3>
              <p className="text-[#101828]">{medicalCase.symptoms}</p>
            </div>

            {medicalCase.diagnosis && (
              <div>
                <h3 className="text-sm text-[#6b7280] mb-2">Diagnosis</h3>
                <p className="text-[#101828]">{medicalCase.diagnosis}</p>
              </div>
            )}

            {medicalCase.treatmentPlan && (
              <div>
                <h3 className="text-sm text-[#6b7280] mb-2">Treatment Plan</h3>
                <p className="text-[#101828]">{medicalCase.treatmentPlan}</p>
              </div>
            )}

            {medicalCase.notes && (
              <div>
                <h3 className="text-sm text-[#6b7280] mb-2">Additional Notes</h3>
                <p className="text-[#101828]">{medicalCase.notes}</p>
              </div>
            )}
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg text-[#101828] font-semibold">Case Timeline</h2>
              <button
                onClick={() => setIsAddingUpdate(true)}
                className="bg-[#E0773B] text-white px-3 py-1.5 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Update
              </button>
            </div>

            {/* Add Update Form */}
            {isAddingUpdate && (
              <div className="mb-6 p-4 bg-[#f9fafb] rounded-lg border border-[#e5e7eb]">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-[#101828] mb-1">
                      Update Type
                    </label>
                    <select
                      value={updateForm.type}
                      onChange={(e) => setUpdateForm({ ...updateForm, type: e.target.value as any })}
                      className="w-full px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    >
                      <option value="note">Note</option>
                      <option value="diagnosis">Diagnosis</option>
                      <option value="treatment">Treatment</option>
                      <option value="lab_order">Lab Order</option>
                      <option value="billing">Billing</option>
                      <option value="status_change">Status Change</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#101828] mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={updateForm.title}
                      onChange={(e) => setUpdateForm({ ...updateForm, title: e.target.value })}
                      placeholder="Update title..."
                      className="w-full px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#101828] mb-1">
                      Description
                    </label>
                    <textarea
                      value={updateForm.description}
                      onChange={(e) => setUpdateForm({ ...updateForm, description: e.target.value })}
                      placeholder="Update description..."
                      rows={3}
                      className="w-full px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleAddUpdate}
                      className="flex-1 bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#c96632] transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Save className="w-4 h-4" />
                      Save Update
                    </button>
                    <button
                      onClick={() => setIsAddingUpdate(false)}
                      className="flex-1 bg-white text-[#6b7280] px-4 py-2 rounded-lg border border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Timeline Items */}
            <div className="space-y-4">
              {[...medicalCase.updates].reverse().map((update, index) => (
                <div key={update.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 ${getUpdateColor(update.type)} rounded-full flex items-center justify-center text-white`}>
                      {getUpdateIcon(update.type)}
                    </div>
                    {index < medicalCase.updates.length - 1 && (
                      <div className="w-px h-full bg-[#e5e7eb] mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-[#101828] font-medium">{update.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                        <Clock className="w-3 h-3" />
                        {update.time}
                      </div>
                    </div>
                    <p className="text-sm text-[#6b7280] mb-2">{update.description}</p>
                    <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                      <Calendar className="w-3 h-3" />
                      {update.date} · By {update.updatedBy}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-6">
            <h2 className="text-lg text-[#101828] font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setIsEditingStatus(true);
                  setNewStatus(medicalCase.status);
                }}
                className="w-full bg-[#E0773B] text-white px-4 py-2.5 rounded-lg hover:bg-[#c96632] transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Edit className="w-4 h-4" />
                Update Status
              </button>
              <button
                onClick={() => toast.info('Order lab tests')}
                className="w-full bg-white text-[#101828] px-4 py-2.5 rounded-lg border border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Activity className="w-4 h-4" />
                Order Lab Tests
              </button>
              <button
                onClick={() => toast.info('Generate bill')}
                className="w-full bg-white text-[#101828] px-4 py-2.5 rounded-lg border border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <FileText className="w-4 h-4" />
                Generate Bill
              </button>
            </div>
          </div>

          {/* Status Update Modal */}
          {isEditingStatus && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl p-6 max-w-md w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg text-[#101828] font-semibold">Update Case Status</h3>
                  <button
                    onClick={() => setIsEditingStatus(false)}
                    className="text-[#6b7280] hover:text-[#101828] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-3 mb-4">
                  {(['Open', 'Ongoing', 'Closed'] as const).map(status => (
                    <button
                      key={status}
                      onClick={() => setNewStatus(status)}
                      className={`w-full px-4 py-3 rounded-lg text-left transition-colors ${
                        newStatus === status
                          ? getStatusColor(status)
                          : 'bg-[#f9fafb] text-[#101828] border border-[#e5e7eb]'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleStatusChange}
                    className="flex-1 bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#c96632] transition-colors"
                  >
                    Update Status
                  </button>
                  <button
                    onClick={() => setIsEditingStatus(false)}
                    className="flex-1 bg-white text-[#6b7280] px-4 py-2 rounded-lg border border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Case Stats */}
          <div className="bg-white rounded-xl border border-[#e5e7eb] p-6">
            <h2 className="text-lg text-[#101828] font-semibold mb-4">Case Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6b7280]">Total Updates</span>
                <span className="text-[#101828] font-medium">{medicalCase.updates.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6b7280]">Lab Orders</span>
                <span className="text-[#101828] font-medium">{medicalCase.labOrders?.length || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6b7280]">Billing Entries</span>
                <span className="text-[#101828] font-medium">{medicalCase.billingEntries?.length || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#6b7280]">Days Open</span>
                <span className="text-[#101828] font-medium">
                  {Math.floor((new Date().getTime() - new Date(medicalCase.admitDate).getTime()) / (1000 * 60 * 60 * 24))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
