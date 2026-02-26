import { useState } from 'react';
import { Search, DollarSign, CreditCard, Smartphone, Building, CheckCircle, AlertCircle } from 'lucide-react';

export default function PaymentCollection() {
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const pendingPayments = [
    {
      id: 'INV-001',
      patientId: 'PT-001',
      patientName: 'John Smith',
      billDate: '2024-12-16',
      totalAmount: 345.50,
      paidAmount: 0,
      pendingAmount: 345.50,
      status: 'pending',
      dueDate: '2024-12-23',
    },
    {
      id: 'INV-002',
      patientId: 'PT-003',
      patientName: 'Robert Wilson',
      billDate: '2024-12-15',
      totalAmount: 520.00,
      paidAmount: 200,
      pendingAmount: 320.00,
      status: 'partial',
      dueDate: '2024-12-22',
    },
    {
      id: 'INV-003',
      patientId: 'PT-007',
      patientName: 'Sarah Miller',
      billDate: '2024-12-10',
      totalAmount: 180.00,
      paidAmount: 0,
      pendingAmount: 180.00,
      status: 'overdue',
      dueDate: '2024-12-17',
    },
  ];

  const recentPayments = [
    {
      id: 'PAY-001',
      invoiceId: 'INV-004',
      patientName: 'Emma Davis',
      amount: 250,
      method: 'Card',
      date: '2024-12-16',
      time: '10:30 AM',
      status: 'completed',
    },
    {
      id: 'PAY-002',
      invoiceId: 'INV-005',
      patientName: 'Michael Brown',
      amount: 100,
      method: 'UPI',
      date: '2024-12-16',
      time: '09:15 AM',
      status: 'completed',
    },
  ];

  const handleCollectPayment = () => {
    if (!selectedPayment || !amountReceived) return;
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedPayment(null);
      setAmountReceived('');
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'pending': 'bg-yellow-100 text-yellow-700',
      'partial': 'bg-[#fde9df] text-[#a8502a]',
      'overdue': 'bg-red-100 text-red-700',
      'completed': 'bg-green-100 text-green-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  if (showSuccess) {
    return (
      <div className="p-8 flex items-center justify-center min-h-full">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-gray-900 mb-2">Payment Collected Successfully!</h2>
          <p className="text-gray-600 mb-4">Receipt #RCP-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</p>
          <button className="bg-[#E0773B] text-white px-6 py-2 rounded-lg hover:bg-[#c96632] transition-colors">
            Print Receipt
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="mb-6 md:mb-8 mt-16 lg:mt-0">
        <h1 className="text-xl md:text-2xl lg:text-3xl text-gray-900 mb-2">Payment Collection</h1>
        <p className="text-sm md:text-base text-gray-600">Manage and collect patient payments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Pending</div>
            <DollarSign className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-3xl text-gray-900">
            ${pendingPayments.reduce((sum, p) => sum + p.pendingAmount, 0).toFixed(2)}
          </div>
        </div>

        <div className="bg-green-50 rounded-xl border border-green-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-green-700">Collected Today</div>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl text-green-900">
            ${recentPayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
          </div>
        </div>

        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-yellow-700">Partial Payments</div>
            <AlertCircle className="w-5 h-5 text-yellow-600" />
          </div>
          <div className="text-3xl text-yellow-900">
            {pendingPayments.filter(p => p.status === 'partial').length}
          </div>
        </div>

        <div className="bg-red-50 rounded-xl border border-red-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-red-700">Overdue</div>
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div className="text-3xl text-red-900">
            {pendingPayments.filter(p => p.status === 'overdue').length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Pending Payments */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-gray-900">Pending Payments</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {pendingPayments.map((payment) => (
                <div
                  key={payment.id}
                  onClick={() => setSelectedPayment(payment)}
                  className={`p-6 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedPayment?.id === payment.id ? 'bg-[#fde9df] border-l-4 border-[#E0773B]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-gray-900 mb-1">{payment.patientName}</div>
                      <div className="text-sm text-gray-600">
                        Invoice: {payment.id} • Patient: {payment.patientId}
                      </div>
                      <div className="text-sm text-gray-500">Bill Date: {payment.billDate}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(payment.status)}`}>
                      {payment.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Total Amount</div>
                      <div className="text-gray-900">${payment.totalAmount.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Paid</div>
                      <div className="text-green-600">${payment.paidAmount.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Pending</div>
                      <div className="text-red-600">${payment.pendingAmount.toFixed(2)}</div>
                    </div>
                  </div>

                  {payment.status === 'overdue' && (
                    <div className="mt-3 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Overdue since {payment.dueDate}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Payments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-6">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-gray-900">Recent Payments</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {recentPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="text-gray-900 mb-1">{payment.patientName}</div>
                      <div className="text-sm text-gray-600">{payment.invoiceId} • {payment.method}</div>
                      <div className="text-xs text-gray-500">{payment.date} at {payment.time}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg text-green-600 mb-1">${payment.amount}</div>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                        Completed
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Payment Collection */}
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-8">
            <h3 className="text-gray-900 mb-6">Collect Payment</h3>

            {selectedPayment ? (
              <div>
                <div className="p-4 bg-[#fde9df] rounded-lg border border-[#fbd0be] mb-6">
                  <div className="text-sm text-[#E0773B] mb-3">
                    <strong>{selectedPayment.patientName}</strong>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#a8502a]">Invoice:</span>
                      <p className="text-[#E0773B]">{selectedPayment.id}</p>
                    </div>
                    <div>
                      <span className="text-[#a8502a]">Patient ID:</span>
                      <p className="text-[#E0773B]">{selectedPayment.patientId}</p>
                    </div>
                    <div>
                      <span className="text-[#a8502a]">Total:</span>
                      <p className="text-[#E0773B]">${selectedPayment.totalAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <span className="text-[#a8502a]">Pending:</span>
                      <p className="text-red-600">${selectedPayment.pendingAmount.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Payment Method *</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setPaymentMethod('cash')}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          paymentMethod === 'cash'
                            ? 'border-[#E0773B] bg-[#fde9df] text-[#a8502a]'
                            : 'border-gray-300 text-gray-700'
                        }`}
                      >
                        <DollarSign className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-xs">Cash</div>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          paymentMethod === 'card'
                            ? 'border-[#E0773B] bg-[#fde9df] text-[#a8502a]'
                            : 'border-gray-300 text-gray-700'
                        }`}
                      >
                        <CreditCard className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-xs">Card</div>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('upi')}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          paymentMethod === 'upi'
                            ? 'border-[#E0773B] bg-[#fde9df] text-[#a8502a]'
                            : 'border-gray-300 text-gray-700'
                        }`}
                      >
                        <Smartphone className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-xs">UPI</div>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('insurance')}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          paymentMethod === 'insurance'
                            ? 'border-[#E0773B] bg-[#fde9df] text-[#a8502a]'
                            : 'border-gray-300 text-gray-700'
                        }`}
                      >
                        <Building className="w-5 h-5 mx-auto mb-1" />
                        <div className="text-xs">Insurance</div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Amount Received *</label>
                    <input
                      type="number"
                      value={amountReceived}
                      onChange={(e) => setAmountReceived(e.target.value)}
                      max={selectedPayment.pendingAmount}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="0.00"
                    />
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => setAmountReceived(selectedPayment.pendingAmount.toString())}
                        className="text-xs text-blue-600 hover:text-blue-700"
                      >
                        Full Amount
                      </button>
                      <button
                        onClick={() => setAmountReceived((selectedPayment.pendingAmount / 2).toString())}
                        className="text-xs text-blue-600 hover:text-blue-700"
                      >
                        Half
                      </button>
                    </div>
                  </div>

                  {parseFloat(amountReceived) > 0 && (
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-green-700">Change:</span>
                        <span className="text-green-900">
                          ${Math.max(0, parseFloat(amountReceived) - selectedPayment.pendingAmount).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-green-700">Remaining:</span>
                        <span className="text-green-900">
                          ${Math.max(0, selectedPayment.pendingAmount - parseFloat(amountReceived)).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleCollectPayment}
                  disabled={!amountReceived || parseFloat(amountReceived) <= 0}
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <CheckCircle className="w-5 h-5" />
                  Collect Payment
                </button>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>Select a pending payment to collect</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}