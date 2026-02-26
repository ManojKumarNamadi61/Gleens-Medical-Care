import { useState } from 'react';
import { Search, Plus, Trash2, Save, Printer, CheckCircle } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';

export default function BillingInvoice() {
  const { patients, addPayment } = useAppData();
  const [showSuccess, setShowSuccess] = useState(false);
  const [generatedInvoiceNumber, setGeneratedInvoiceNumber] = useState('');
  const [searchPatient, setSearchPatient] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [billItems, setBillItems] = useState<any[]>([]);
  const [discount, setDiscount] = useState(0);
  const [paymentMode, setPaymentMode] = useState('cash');

  const services = [
    { id: 1, name: 'Consultation Fee', category: 'Consultation', price: 150 },
    { id: 2, name: 'Follow-up Consultation', category: 'Consultation', price: 100 },
    { id: 3, name: 'Complete Blood Count (CBC)', category: 'Lab Test', price: 45 },
    { id: 4, name: 'Lipid Profile', category: 'Lab Test', price: 60 },
    { id: 5, name: 'X-Ray Chest', category: 'Imaging', price: 80 },
    { id: 6, name: 'ECG', category: 'Procedure', price: 50 },
    { id: 7, name: 'Ultrasound Abdomen', category: 'Imaging', price: 120 },
    { id: 8, name: 'Dressing & Bandage', category: 'Procedure', price: 30 },
  ];

  const addItem = (service: typeof services[0]) => {
    const existingItem = billItems.find(item => item.id === service.id);
    if (existingItem) {
      setBillItems(billItems.map(item =>
        item.id === service.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setBillItems([...billItems, { ...service, quantity: 1 }]);
    }
  };

  const removeItem = (serviceId: number) => {
    setBillItems(billItems.filter(item => item.id !== serviceId));
  };

  const updateQuantity = (serviceId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(serviceId);
    } else {
      setBillItems(billItems.map(item =>
        item.id === serviceId ? { ...item, quantity } : item
      ));
    }
  };

  const subtotal = billItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * discount) / 100;
  const taxRate = 5; // 5% tax
  const taxAmount = ((subtotal - discountAmount) * taxRate) / 100;
  const total = subtotal - discountAmount + taxAmount;

  const handleGenerateBill = () => {
    if (!selectedPatient || billItems.length === 0) {
      toast.error('Please select a patient and add items to the bill.');
      return;
    }

    const invoiceNumber = `INV-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    setGeneratedInvoiceNumber(invoiceNumber);

    // Add payment to context
    addPayment({
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      amount: total,
      paymentMode: paymentMode,
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      invoiceNumber: invoiceNumber,
      items: billItems.map(item => ({
        serviceId: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity,
      })),
      discount: discountAmount,
      tax: taxAmount,
      totalAmount: total,
    });

    toast.success('Invoice generated successfully!');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      // Reset form
      setBillItems([]);
      setDiscount(0);
      setSelectedPatient(null);
      setSearchPatient('');
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="p-8 flex items-center justify-center min-h-full">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-gray-900 mb-2">Invoice Generated Successfully!</h2>
          <p className="text-gray-600 mb-4">Invoice #INV-{generatedInvoiceNumber}</p>
          <div className="flex gap-3 justify-center">
            <button className="bg-[#E0773B] text-white px-6 py-2 rounded-lg hover:bg-[#c96632] transition-colors flex items-center gap-2">
              <Printer className="w-4 h-4" />
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="mb-6 md:mb-8 mt-16 lg:mt-0">
        <h1 className="text-xl md:text-2xl lg:text-3xl text-gray-900 mb-2">Billing & Invoice Generation</h1>
        <p className="text-sm md:text-base text-gray-600">Create and manage patient invoices</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Bill Creation */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Selection */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-gray-900 mb-4">Patient Information</h3>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search patient by name, ID, or phone..."
                value={searchPatient}
                onChange={(e) => {
                  setSearchPatient(e.target.value);
                  if (e.target.value.length > 2) {
                    const foundPatient = patients.find(patient =>
                      patient.name.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      patient.id.toLowerCase().includes(e.target.value.toLowerCase()) ||
                      patient.phone.includes(e.target.value)
                    );
                    setSelectedPatient(foundPatient || null);
                  }
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {selectedPatient && (
              <div className="p-4 bg-[#fde9df] rounded-lg border border-[#fbd0be]">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Patient:</span>
                    <p className="text-gray-900">{selectedPatient.name} ({selectedPatient.id})</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <p className="text-gray-900">{selectedPatient.phone}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Doctor:</span>
                    <p className="text-gray-900">{selectedPatient.doctor}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Visit Date:</span>
                    <p className="text-gray-900">{selectedPatient.visitDate}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Services & Items */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-gray-900 mb-4">Add Services & Items</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {services.map(service => (
                <button
                  key={service.id}
                  onClick={() => addItem(service)}
                  className="p-3 bg-gray-50 hover:bg-[#fde9df] border border-gray-200 hover:border-[#E0773B] rounded-lg transition-all text-left"
                >
                  <div className="text-sm text-gray-900 mb-1">{service.name}</div>
                  <div className="text-xs text-gray-600">{service.category}</div>
                  <div className="text-sm text-[#E0773B] mt-2">${service.price}</div>
                </button>
              ))}
            </div>

            {/* Bill Items Table */}
            {billItems.length > 0 && (
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm text-gray-700">Item</th>
                      <th className="px-4 py-3 text-center text-sm text-gray-700">Qty</th>
                      <th className="px-4 py-3 text-right text-sm text-gray-700">Price</th>
                      <th className="px-4 py-3 text-right text-sm text-gray-700">Total</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {billItems.map(item => (
                      <tr key={item.id}>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {item.name}
                          <div className="text-xs text-gray-500">{item.category}</div>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                            className="w-16 px-2 py-1 border border-gray-300 rounded text-center text-sm"
                          />
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-gray-900">${item.price}</td>
                        <td className="px-4 py-3 text-right text-sm text-gray-900">${item.price * item.quantity}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Summary */}
        <div className="space-y-6">
          {/* Bill Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-8">
            <h3 className="text-gray-900 mb-6">Bill Summary</h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">${subtotal.toFixed(2)}</span>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Discount (%)</span>
                  <span className="text-gray-900">-${discountAmount.toFixed(2)}</span>
                </div>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Enter discount %"
                />
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax ({taxRate}%)</span>
                <span className="text-gray-900">${taxAmount.toFixed(2)}</span>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-900">Total Amount</span>
                  <span className="text-2xl text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Mode */}
            <div className="mb-6">
              <label className="block text-sm text-gray-700 mb-2">Payment Mode</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="upi">UPI</option>
                <option value="insurance">Insurance</option>
              </select>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={handleGenerateBill}
                disabled={!selectedPatient || billItems.length === 0}
                className="w-full bg-[#E0773B] text-white px-6 py-3 rounded-lg hover:bg-[#c96632] transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5" />
                Generate Invoice
              </button>

              <button className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <Printer className="w-5 h-5" />
                Preview Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}