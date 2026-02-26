import { useState } from 'react';
import { 
  Search, Plus, DollarSign, FileText, Download, Send, RefreshCw, 
  CreditCard, CheckCircle, Clock, AlertCircle, Trash2, Edit, 
  TrendingUp, TrendingDown, Calendar, ChevronDown, Filter
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';
import BillCreation from './BillCreation';
import PaymentMethodCreation, { PaymentMethodData } from './PaymentMethodCreation';

interface Bill {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  items: Array<{
    name: string;
    category: string;
    price: number;
    quantity: number;
  }>;
}

interface PaymentMethod {
  id: string;
  type: 'Visa' | 'MasterCard' | 'Amex';
  lastFour: string;
  expiryDate: string;
  isDefault: boolean;
}

interface Transaction {
  id: string;
  type: 'Payment Received' | 'Refund Processed' | 'Scheduled Payment';
  date: string;
  invoiceNumber?: string;
  paymentMethod?: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

export default function BillingPayments() {
  const { patients, addPayment, payments } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All Status' | 'Paid' | 'Pending' | 'Overdue'>('All Status');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [showAddMethodModal, setShowAddMethodModal] = useState(false);
  const [showBillCreationModal, setShowBillCreationModal] = useState(false);

  // Sample bills data (will be expanded to 20)
  const [bills, setBills] = useState<Bill[]>([
    {
      id: 'BNV-2024-001',
      invoiceNumber: '#INV-2024-001',
      patientId: 'PT-001',
      patientName: 'Sarah Johnson',
      date: 'Jan 15, 2024',
      amount: 2450.00,
      status: 'Paid',
      items: [
        { name: 'Surgery', category: 'Diagnostic Test', price: 2000, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 450, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-002',
      invoiceNumber: '#INV-2024-002',
      patientId: 'PT-002',
      patientName: 'Michael Chen',
      date: 'Jan 20, 2024',
      amount: 850.00,
      status: 'Pending',
      items: [
        { name: 'Blood Test', category: 'Lab Test', price: 350, quantity: 1 },
        { name: 'X-Ray', category: 'Imaging', price: 500, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-003',
      invoiceNumber: '#INV-2024-003',
      patientId: 'PT-003',
      patientName: 'Emily Rodriguez',
      date: 'Jan 17, 2024',
      amount: 1200.00,
      status: 'Overdue',
      items: [
        { name: 'ECG Test', category: 'Diagnostic Test', price: 700, quantity: 1 },
        { name: 'Follow-up', category: 'Consultation', price: 500, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-004',
      invoiceNumber: '#INV-2024-004',
      patientId: 'PT-004',
      patientName: 'James Wilson',
      date: 'Jan 22, 2024',
      amount: 3100.00,
      status: 'Paid',
      items: [
        { name: 'MRI Scan', category: 'Imaging', price: 2500, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 600, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-005',
      invoiceNumber: '#INV-2024-005',
      patientId: 'PT-005',
      patientName: 'Olivia Martinez',
      date: 'Jan 25, 2024',
      amount: 640.00,
      status: 'Pending',
      items: [
        { name: 'Blood Sugar Test', category: 'Lab Test', price: 140, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 500, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-006',
      invoiceNumber: '#INV-2024-006',
      patientId: 'PT-006',
      patientName: 'David Thompson',
      date: 'Jan 10, 2024',
      amount: 1800.00,
      status: 'Overdue',
      items: [
        { name: 'CT Scan', category: 'Imaging', price: 1500, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 300, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-007',
      invoiceNumber: '#INV-2024-007',
      patientId: 'PT-007',
      patientName: 'Sophia Anderson',
      date: 'Jan 28, 2024',
      amount: 950.00,
      status: 'Paid',
      items: [
        { name: 'Ultrasound', category: 'Imaging', price: 650, quantity: 1 },
        { name: 'Lab Work', category: 'Lab Test', price: 300, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-008',
      invoiceNumber: '#INV-2024-008',
      patientId: 'PT-008',
      patientName: 'Daniel Brown',
      date: 'Feb 01, 2024',
      amount: 450.00,
      status: 'Pending',
      items: [
        { name: 'General Checkup', category: 'Consultation', price: 450, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-009',
      invoiceNumber: '#INV-2024-009',
      patientId: 'PT-009',
      patientName: 'Isabella Garcia',
      date: 'Feb 03, 2024',
      amount: 2200.00,
      status: 'Paid',
      items: [
        { name: 'Surgery Consultation', category: 'Consultation', price: 800, quantity: 1 },
        { name: 'Pre-op Tests', category: 'Lab Test', price: 1400, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-010',
      invoiceNumber: '#INV-2024-010',
      patientId: 'PT-010',
      patientName: 'Matthew Davis',
      date: 'Feb 05, 2024',
      amount: 750.00,
      status: 'Pending',
      items: [
        { name: 'Diabetes Panel', category: 'Lab Test', price: 350, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 400, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-011',
      invoiceNumber: '#INV-2024-011',
      patientId: 'PT-011',
      patientName: 'Ava Wilson',
      date: 'Jan 05, 2024',
      amount: 1500.00,
      status: 'Overdue',
      items: [
        { name: 'Cardiology Test', category: 'Diagnostic Test', price: 1200, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 300, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-012',
      invoiceNumber: '#INV-2024-012',
      patientId: 'PT-012',
      patientName: 'William Taylor',
      date: 'Feb 07, 2024',
      amount: 3600.00,
      status: 'Paid',
      items: [
        { name: 'Orthopedic Surgery', category: 'Surgery', price: 3000, quantity: 1 },
        { name: 'Post-op Care', category: 'Treatment', price: 600, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-013',
      invoiceNumber: '#INV-2024-013',
      patientId: 'PT-013',
      patientName: 'Charlotte Moore',
      date: 'Feb 08, 2024',
      amount: 890.00,
      status: 'Pending',
      items: [
        { name: 'Thyroid Test', category: 'Lab Test', price: 290, quantity: 1 },
        { name: 'Endocrinology Consult', category: 'Consultation', price: 600, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-014',
      invoiceNumber: '#INV-2024-014',
      patientId: 'PT-014',
      patientName: 'Benjamin Jackson',
      date: 'Feb 09, 2024',
      amount: 1100.00,
      status: 'Paid',
      items: [
        { name: 'Gastroscopy', category: 'Procedure', price: 900, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 200, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-015',
      invoiceNumber: '#INV-2024-015',
      patientId: 'PT-015',
      patientName: 'Mia White',
      date: 'Jan 12, 2024',
      amount: 2100.00,
      status: 'Overdue',
      items: [
        { name: 'Dermatology Treatment', category: 'Treatment', price: 1500, quantity: 1 },
        { name: 'Follow-up Visit', category: 'Consultation', price: 600, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-016',
      invoiceNumber: '#INV-2024-016',
      patientId: 'PT-016',
      patientName: 'Lucas Harris',
      date: 'Feb 10, 2024',
      amount: 550.00,
      status: 'Pending',
      items: [
        { name: 'Eye Exam', category: 'Consultation', price: 350, quantity: 1 },
        { name: 'Vision Test', category: 'Diagnostic Test', price: 200, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-017',
      invoiceNumber: '#INV-2024-017',
      patientId: 'PT-017',
      patientName: 'Amelia Martin',
      date: 'Feb 11, 2024',
      amount: 4200.00,
      status: 'Paid',
      items: [
        { name: 'Cardiac Surgery', category: 'Surgery', price: 3500, quantity: 1 },
        { name: 'ICU Stay', category: 'Hospital', price: 700, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-018',
      invoiceNumber: '#INV-2024-018',
      patientId: 'PT-018',
      patientName: 'Henry Lee',
      date: 'Feb 12, 2024',
      amount: 720.00,
      status: 'Pending',
      items: [
        { name: 'Allergy Testing', category: 'Lab Test', price: 420, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 300, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-019',
      invoiceNumber: '#INV-2024-019',
      patientId: 'PT-019',
      patientName: 'Evelyn Walker',
      date: 'Feb 13, 2024',
      amount: 1450.00,
      status: 'Paid',
      items: [
        { name: 'Physical Therapy', category: 'Treatment', price: 950, quantity: 1 },
        { name: 'Consultation', category: 'Consultation', price: 500, quantity: 1 }
      ]
    },
    {
      id: 'BNV-2024-020',
      invoiceNumber: '#INV-2024-020',
      patientId: 'PT-020',
      patientName: 'Alexander Hall',
      date: 'Feb 14, 2024',
      amount: 980.00,
      status: 'Pending',
      items: [
        { name: 'Vaccination', category: 'Immunization', price: 180, quantity: 1 },
        { name: 'Health Checkup', category: 'Consultation', price: 800, quantity: 1 }
      ]
    },
  ]);

  // Payment Methods
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: 'PM-001', type: 'Visa', lastFour: '4332', expiryDate: 'Expires 10/25', isDefault: true },
    { id: 'PM-002', type: 'MasterCard', lastFour: '8976', expiryDate: 'Expires 05/26', isDefault: false },
    { id: 'PM-003', type: 'Amex', lastFour: '1003', expiryDate: 'Expires 03/25', isDefault: false },
  ]);

  // Transactions
  const [transactions] = useState<Transaction[]>([
    { id: 'TXN-001', type: 'Payment Received', date: 'Feb 03, 2024', invoiceNumber: 'INV-2024-001', paymentMethod: 'Visa ****4332', amount: 2450.00, status: 'Completed' },
    { id: 'TXN-002', type: 'Payment Received', date: 'Jan 05, 2024', invoiceNumber: 'INV-2024-004', paymentMethod: 'MasterCard ****8976', amount: 640.00, status: 'Completed' },
    { id: 'TXN-003', type: 'Refund Processed', date: 'Jan 08, 2024', invoiceNumber: 'INV-2023-950', paymentMethod: 'Visa ****4332', amount: -150.00, status: 'Completed' },
    { id: 'TXN-004', type: 'Payment Received', date: 'Jan 05, 2024', invoiceNumber: 'INV-2023-995', paymentMethod: 'Amex ****1003', amount: 1800.00, status: 'Completed' },
    { id: 'TXN-005', type: 'Scheduled Payment', date: 'Jan 20, 2024', invoiceNumber: 'INV-2024-003', paymentMethod: 'Visa ****4332', amount: 1200.00, status: 'Pending' },
  ]);

  // Calculate stats
  const totalOutstanding = bills.filter(b => b.status === 'Pending' || b.status === 'Overdue').reduce((sum, b) => sum + b.amount, 0);
  const paidThisMonth = bills.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.amount, 0);
  const pendingPayments = bills.filter(b => b.status === 'Pending').length;
  const overdueBills = bills.filter(b => b.status === 'Overdue').length;

  // Filter bills
  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || bill.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handlePayNow = (bill: Bill) => {
    setSelectedBill(bill);
    setShowPaymentModal(true);
  };

  const handleProcessPayment = () => {
    if (!selectedBill) return;

    // Update bill status
    setBills(bills.map(b => 
      b.id === selectedBill.id ? { ...b, status: 'Paid' as const } : b
    ));

    // Add to payments context
    addPayment({
      patientId: selectedBill.patientId,
      patientName: selectedBill.patientName,
      amount: selectedBill.amount,
      paymentMode: 'card',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      invoiceNumber: selectedBill.invoiceNumber,
    });

    toast.success('Payment processed successfully!');
    setShowPaymentModal(false);
    setSelectedBill(null);
  };

  const handleSetDefault = (methodId: string) => {
    setPaymentMethods(paymentMethods.map(pm => ({
      ...pm,
      isDefault: pm.id === methodId
    })));
    toast.success('Default payment method updated!');
  };

  const handleDeleteMethod = (methodId: string) => {
    const method = paymentMethods.find(pm => pm.id === methodId);
    if (method?.isDefault && paymentMethods.length > 1) {
      toast.error('Cannot delete default payment method. Set another method as default first.');
      return;
    }
    setPaymentMethods(paymentMethods.filter(pm => pm.id !== methodId));
    toast.success('Payment method deleted!');
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      Paid: 'bg-green-50 text-green-700 border-green-200',
      Pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      Overdue: 'bg-red-50 text-red-700 border-red-200',
    };
    return styles[status as keyof typeof styles] || styles.Pending;
  };

  const getPaymentMethodIcon = (type: string) => {
    return <CreditCard className="w-6 h-6 text-[#E0773B]" />;
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl md:text-3xl text-[#101828] mb-1">Bills & Payments</h1>
            <p className="text-sm text-[#667085]">Manage billing, invoices, and payment collections</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#101828] hover:bg-gray-50 transition-colors">
              <Calendar className="w-4 h-4" />
              <span>Last Update: Jan 2024-Oct 2024</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#101828] hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export to CSV</span>
            </button>
            <button 
              onClick={() => setShowBillCreationModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#E0773B] text-white rounded-lg text-sm hover:bg-[#C96632] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Bill</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 lg:mb-8">
        <div className="bg-white rounded-xl p-4 md:p-6 border border-[#E5E7EB]">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#D1FAE5] flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#10B981]" />
            </div>
            <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full">+12%</span>
          </div>
          <p className="text-sm text-[#667085] mb-1">Total Outstanding</p>
          <p className="text-2xl md:text-3xl text-[#101828]">${totalOutstanding.toFixed(2)}</p>
        </div>

        <div className="bg-white rounded-xl p-4 md:p-6 border border-[#E5E7EB]">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#DBEAFE] flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full">+18%</span>
          </div>
          <p className="text-sm text-[#667085] mb-1">Paid This Month</p>
          <p className="text-2xl md:text-3xl text-[#101828]">${paidThisMonth.toFixed(2)}</p>
        </div>

        <div className="bg-white rounded-xl p-4 md:p-6 border border-[#E5E7EB]">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#F59E0B]" />
            </div>
          </div>
          <p className="text-sm text-[#667085] mb-1">Pending Payments</p>
          <p className="text-2xl md:text-3xl text-[#101828]">{pendingPayments} Bills</p>
        </div>

        <div className="bg-white rounded-xl p-4 md:p-6 border border-[#E5E7EB]">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#EF4444]" />
            </div>
            <span className="text-xs px-2 py-1 bg-red-50 text-red-700 rounded-full">Action needed</span>
          </div>
          <p className="text-sm text-[#667085] mb-1">Overdue Bills</p>
          <p className="text-2xl md:text-3xl text-[#101828]">{overdueBills} Bills</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-4 md:p-6 border border-[#E5E7EB] mb-6">
        <h2 className="text-lg text-[#101828] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <button className="flex flex-col items-center gap-2 p-4 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#E0773B] flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs text-[#101828] text-center">Pay All Bills</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg transition-colors">
            <div className="w-10 h-10 rounded-lg bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#4A5565]" />
            </div>
            <span className="text-xs text-[#101828] text-center">Generate Report</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg transition-colors">
            <div className="w-10 h-10 rounded-lg bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
              <Download className="w-5 h-5 text-[#4A5565]" />
            </div>
            <span className="text-xs text-[#101828] text-center">Export Data</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg transition-colors">
            <div className="w-10 h-10 rounded-lg bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
              <Plus className="w-5 h-5 text-[#4A5565]" />
            </div>
            <span className="text-xs text-[#101828] text-center">Create Invoice</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg transition-colors">
            <div className="w-10 h-10 rounded-lg bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
              <Send className="w-5 h-5 text-[#4A5565]" />
            </div>
            <span className="text-xs text-[#101828] text-center">Send Reminders</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg transition-colors">
            <div className="w-10 h-10 rounded-lg bg-white border-2 border-[#E5E7EB] flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-[#4A5565]" />
            </div>
            <span className="text-xs text-[#101828] text-center">Recurring Bills</span>
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Bills - Left Side */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-[#E5E7EB]">
            <div className="p-4 md:p-6 border-b border-[#E5E7EB]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <h2 className="text-lg text-[#101828]">Recent Bills</h2>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
                    <input
                      type="text"
                      placeholder="Search bills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full sm:w-64 pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E0773B]"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm text-[#101828] hover:bg-gray-50">
                    <span className="hidden sm:inline">{statusFilter}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-[#667085]">Invoice ID</th>
                    <th className="px-6 py-3 text-left text-xs text-[#667085]">Patient Name</th>
                    <th className="px-6 py-3 text-left text-xs text-[#667085]">Date</th>
                    <th className="px-6 py-3 text-left text-xs text-[#667085]">Amount</th>
                    <th className="px-6 py-3 text-left text-xs text-[#667085]">Status</th>
                    <th className="px-6 py-3 text-left text-xs text-[#667085]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {filteredBills.map((bill) => (
                    <tr key={bill.id} className="hover:bg-[#F9FAFB] transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                            <FileText className="w-4 h-4 text-[#4A5565]" />
                          </div>
                          <span className="text-sm text-[#101828]">{bill.invoiceNumber}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#101828]">{bill.patientName}</td>
                      <td className="px-6 py-4 text-sm text-[#667085]">{bill.date}</td>
                      <td className="px-6 py-4 text-sm text-[#101828]">${bill.amount.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${getStatusBadge(bill.status)}`}>
                          {bill.status === 'Paid' && <CheckCircle className="w-3 h-3" />}
                          {bill.status === 'Pending' && <Clock className="w-3 h-3" />}
                          {bill.status === 'Overdue' && <AlertCircle className="w-3 h-3" />}
                          {bill.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {bill.status !== 'Paid' && (
                            <button
                              onClick={() => handlePayNow(bill)}
                              className="px-3 py-1 bg-[#E0773B] text-white rounded-lg text-xs hover:bg-[#C96632] transition-colors"
                            >
                              Pay Now
                            </button>
                          )}
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Download className="w-4 h-4 text-[#667085]" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden divide-y divide-[#E5E7EB]">
              {filteredBills.map((bill) => (
                <div key={bill.id} className="p-4 hover:bg-[#F9FAFB] transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F3F4F6] flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-[#4A5565]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#101828] mb-1">{bill.invoiceNumber}</p>
                        <p className="text-xs text-[#667085]">{bill.patientName}</p>
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${getStatusBadge(bill.status)}`}>
                      {bill.status === 'Paid' && <CheckCircle className="w-3 h-3" />}
                      {bill.status === 'Pending' && <Clock className="w-3 h-3" />}
                      {bill.status === 'Overdue' && <AlertCircle className="w-3 h-3" />}
                      {bill.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-[#667085]">{bill.date}</p>
                    <p className="text-sm text-[#101828]">${bill.amount.toFixed(2)}</p>
                  </div>
                  {bill.status !== 'Paid' && (
                    <button
                      onClick={() => handlePayNow(bill)}
                      className="w-full px-4 py-2 bg-[#E0773B] text-white rounded-lg text-sm hover:bg-[#C96632] transition-colors"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Methods - Right Side */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg text-[#101828]">Payment Methods</h2>
              <button
                onClick={() => setShowAddMethodModal(true)}
                className="text-sm text-[#E0773B] hover:text-[#C96632] transition-colors"
              >
                + Add
              </button>
            </div>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div key={method.id} className="border border-[#E5E7EB] rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                        {getPaymentMethodIcon(method.type)}
                      </div>
                      <div>
                        <p className="text-sm text-[#101828] mb-1">{method.type}</p>
                        <p className="text-xs text-[#667085]">****{method.lastFour}</p>
                      </div>
                    </div>
                    {method.isDefault && (
                      <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs">Default</span>
                    )}
                  </div>
                  <p className="text-xs text-[#667085] mb-3">{method.expiryDate}</p>
                  <div className="flex items-center gap-2 text-xs">
                    {!method.isDefault && (
                      <button
                        onClick={() => handleSetDefault(method.id)}
                        className="text-[#E0773B] hover:text-[#C96632] transition-colors"
                      >
                        Set Default
                      </button>
                    )}
                    <button className="text-[#667085] hover:text-[#4A5565] transition-colors">Edit</button>
                    <button
                      onClick={() => handleDeleteMethod(method.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] mt-6">
        <div className="p-4 md:p-6 border-b border-[#E5E7EB] flex items-center justify-between">
          <h2 className="text-lg text-[#101828]">Transaction History</h2>
          <div className="flex items-center gap-2">
            <button className="text-sm text-[#667085] hover:text-[#4A5565]">All Transactions</button>
            <ChevronDown className="w-4 h-4 text-[#667085]" />
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden md:block">
          {transactions.map((txn) => (
            <div key={txn.id} className="p-6 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${
                    txn.status === 'Completed' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="text-sm text-[#101828] mb-1">{txn.type} • {txn.invoiceNumber}</p>
                    <p className="text-xs text-[#667085]">{txn.date} • {txn.paymentMethod}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.amount > 0 ? '+' : ''}${Math.abs(txn.amount).toFixed(2)}
                  </p>
                  <p className="text-xs text-[#667085]">{txn.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          {transactions.map((txn) => (
            <div key={txn.id} className="p-4 border-b border-[#E5E7EB]">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-2">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${
                    txn.status === 'Completed' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="text-sm text-[#101828] mb-1">{txn.type}</p>
                    <p className="text-xs text-[#667085] mb-1">{txn.invoiceNumber}</p>
                    <p className="text-xs text-[#667085]">{txn.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.amount > 0 ? '+' : ''}${Math.abs(txn.amount).toFixed(2)}
                  </p>
                  <p className="text-xs text-[#667085]">{txn.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedBill && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl text-[#101828] mb-4">Process Payment</h3>
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-[#667085] mb-1">Patient</p>
                <p className="text-[#101828]">{selectedBill.patientName}</p>
              </div>
              <div>
                <p className="text-sm text-[#667085] mb-1">Invoice Number</p>
                <p className="text-[#101828]">{selectedBill.invoiceNumber}</p>
              </div>
              <div>
                <p className="text-sm text-[#667085] mb-1">Amount to Pay</p>
                <p className="text-2xl text-[#101828]">${selectedBill.amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-[#667085] mb-2">Payment Method</p>
                <select className="w-full p-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E0773B]">
                  {paymentMethods.map((method) => (
                    <option key={method.id} value={method.id}>
                      {method.type} ****{method.lastFour} {method.isDefault ? '(Default)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                  setSelectedBill(null);
                }}
                className="flex-1 px-4 py-2 border border-[#E5E7EB] rounded-lg text-[#101828] hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleProcessPayment}
                className="flex-1 px-4 py-2 bg-[#E0773B] text-white rounded-lg hover:bg-[#C96632] transition-colors"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Bill Modal */}
      {showBillCreationModal && (
        <BillCreation
          onClose={() => setShowBillCreationModal(false)}
          onSuccess={() => {
            // Refresh or reload bills list
            toast.success('Bill created successfully!');
          }}
        />
      )}

      {/* Add Payment Method Modal */}
      {showAddMethodModal && (
        <PaymentMethodCreation
          onClose={() => setShowAddMethodModal(false)}
          onSuccess={(method: PaymentMethodData) => {
            setPaymentMethods([...paymentMethods, {
              id: `PM-${Date.now()}`,
              type: method.type,
              lastFour: method.lastFour,
              expiryDate: method.expiryDate,
              isDefault: method.isDefault,
            }]);
          }}
        />
      )}
    </div>
  );
}