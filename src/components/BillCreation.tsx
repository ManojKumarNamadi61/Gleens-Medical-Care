import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';

interface BillCreationProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function BillCreation({ onClose, onSuccess }: BillCreationProps) {
  const { patients, addPayment } = useAppData();
  const [formData, setFormData] = useState({
    patientName: '',
    amount: '',
    serviceType: '',
    serviceDate: '',
    discount: '',
    tax: '',
    recurring: false,
    description: '',
  });

  const serviceTypes = [
    'Consultation',
    'Lab Test',
    'Imaging (X-Ray/MRI/CT)',
    'Surgery',
    'Emergency Care',
    'Pharmacy',
    'Physical Therapy',
    'Dental Services',
    'Vaccination',
    'Health Checkup',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const calculateTotal = () => {
    const amount = parseFloat(formData.amount) || 0;
    const discount = parseFloat(formData.discount) || 0;
    const tax = parseFloat(formData.tax) || 0;
    
    const subtotal = amount;
    const discountAmount = (subtotal * discount) / 100;
    const taxAmount = ((subtotal - discountAmount) * tax) / 100;
    const total = subtotal - discountAmount + taxAmount;
    
    return {
      subtotal: subtotal.toFixed(2),
      discountAmount: discountAmount.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      total: total.toFixed(2),
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.patientName || !formData.amount || !formData.serviceType || !formData.serviceDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    const totals = calculateTotal();
    const invoiceNumber = `#INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(3, '0')}`;

    // Find patient by name
    const patient = patients.find(p => p.name.toLowerCase() === formData.patientName.toLowerCase());
    
    // Add payment/bill to context
    addPayment({
      patientId: patient?.id || 'PT-TEMP',
      patientName: formData.patientName,
      amount: parseFloat(totals.total),
      paymentMode: 'pending',
      date: formData.serviceDate,
      status: 'Pending',
      invoiceNumber: invoiceNumber,
      items: [{
        serviceId: Math.floor(Math.random() * 1000),
        name: formData.serviceType,
        category: formData.serviceType,
        price: parseFloat(formData.amount),
        quantity: 1,
        total: parseFloat(formData.amount),
      }],
      discount: parseFloat(formData.discount) || 0,
      tax: parseFloat(formData.tax) || 0,
      totalAmount: parseFloat(totals.total),
    });

    toast.success(`Bill ${invoiceNumber} created successfully!`);
    onSuccess();
    onClose();
  };

  const totals = calculateTotal();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E0773B] flex items-center justify-center text-white font-semibold">
              1
            </div>
            <h2 className="text-xl text-[#101828]">New Bill Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#667085]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Patient Name */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Patient Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                placeholder="Enter Patient Name"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              />
            </div>

            {/* Service Type */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Service Type <span className="text-red-500">*</span>
              </label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              >
                <option value="">Choose Service type</option>
                {serviceTypes.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Amount (USD) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="$ 0.00"
                step="0.01"
                min="0"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              />
            </div>

            {/* Service Date */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Service Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="serviceDate"
                  value={formData.serviceDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                  required
                />
              </div>
            </div>

            {/* Discount */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Discount (%)
              </label>
              <input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
                placeholder="% 0"
                step="0.01"
                min="0"
                max="100"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
              />
            </div>

            {/* Tax */}
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Tax (%)
              </label>
              <input
                type="number"
                name="tax"
                value={formData.tax}
                onChange={handleChange}
                placeholder="% 0"
                step="0.01"
                min="0"
                max="100"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
              />
            </div>
          </div>

          {/* Calculation Summary */}
          <div className="bg-[#F9FAFB] rounded-lg p-4 mb-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#667085]">Subtotal</span>
              <span className="text-[#101828]">${totals.subtotal}</span>
            </div>
            {parseFloat(formData.discount) > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-[#667085]">Discount ({formData.discount}%)</span>
                <span className="text-red-600">-${totals.discountAmount}</span>
              </div>
            )}
            {parseFloat(formData.tax) > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-[#667085]">Tax ({formData.tax}%)</span>
                <span className="text-[#101828]">+${totals.taxAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold border-t border-[#E5E7EB] pt-2">
              <span className="text-[#101828]">Total</span>
              <span className="text-[#E0773B]">${totals.total}</span>
            </div>
          </div>

          {/* Recurring Bill */}
          <div className="mb-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="recurring"
                checked={formData.recurring}
                onChange={handleChange}
                className="w-4 h-4 text-[#E0773B] border-[#E5E7EB] rounded focus:ring-[#E0773B]"
              />
              <span className="text-sm text-[#101828]">Recurring Bill</span>
            </label>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm text-[#101828] mb-2">
              Department Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter Department Description"
              rows={4}
              className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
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
              Create Bill
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
