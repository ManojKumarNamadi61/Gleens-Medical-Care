import { useState } from 'react';
import { X, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentMethodCreationProps {
  onClose: () => void;
  onSuccess: (method: PaymentMethodData) => void;
}

export interface PaymentMethodData {
  id: string;
  type: 'Visa' | 'MasterCard' | 'Amex';
  cardNumber: string;
  lastFour: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  isDefault: boolean;
}

export default function PaymentMethodCreation({ onClose, onSuccess }: PaymentMethodCreationProps) {
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: '',
    setAsDefault: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    let processedValue = value;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      processedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      if (processedValue.length > 19) return; // Max 16 digits + 3 spaces
    }
    
    // Format expiry date
    if (name === 'expiryDate') {
      processedValue = value.replace(/\D/g, '');
      if (processedValue.length >= 2) {
        processedValue = processedValue.slice(0, 2) + '/' + processedValue.slice(2, 4);
      }
      if (processedValue.length > 5) return;
    }
    
    // Limit CVV to 3-4 digits
    if (name === 'cvv') {
      processedValue = value.replace(/\D/g, '');
      if (processedValue.length > 4) return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : processedValue
    }));
  };

  const detectCardType = (cardNumber: string): 'Visa' | 'MasterCard' | 'Amex' => {
    const number = cardNumber.replace(/\s/g, '');
    if (number.startsWith('4')) return 'Visa';
    if (number.startsWith('5')) return 'MasterCard';
    if (number.startsWith('3')) return 'Amex';
    return 'Visa'; // default
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.cardNumber || !formData.cardholderName || !formData.expiryDate || !formData.cvv) {
      toast.error('Please fill in all required fields');
      return;
    }

    const cardNumberDigits = formData.cardNumber.replace(/\s/g, '');
    if (cardNumberDigits.length < 15 || cardNumberDigits.length > 16) {
      toast.error('Invalid card number');
      return;
    }

    if (formData.cvv.length < 3) {
      toast.error('Invalid CVV');
      return;
    }

    const cardType = detectCardType(formData.cardNumber);
    const lastFour = cardNumberDigits.slice(-4);

    const newMethod: PaymentMethodData = {
      id: `PM-${Date.now()}`,
      type: cardType,
      cardNumber: formData.cardNumber,
      lastFour,
      cardholderName: formData.cardholderName,
      expiryDate: `Expires ${formData.expiryDate}`,
      cvv: formData.cvv,
      isDefault: formData.setAsDefault,
    };

    onSuccess(newMethod);
    toast.success('Payment method added successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
          <h2 className="text-xl text-[#101828]">Add Payment Method</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#667085]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Card Number */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Card Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 pl-12 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              />
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#667085]" />
            </div>
          </div>

          {/* Cardholder Name */}
          <div>
            <label className="block text-sm text-[#101828] mb-2">
              Cardholder Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="cardholderName"
              value={formData.cardholderName}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
              required
            />
          </div>

          {/* Expiry Date and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                Expiry Date <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                placeholder="MM/YY"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-[#101828] mb-2">
                CVV <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                placeholder="123"
                className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B] text-sm"
                required
              />
            </div>
          </div>

          {/* Set as Default */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="setAsDefault"
                checked={formData.setAsDefault}
                onChange={handleChange}
                className="w-4 h-4 text-[#E0773B] border-[#E5E7EB] rounded focus:ring-[#E0773B]"
              />
              <span className="text-sm text-[#101828]">Set as default payment method</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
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
              Add Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
