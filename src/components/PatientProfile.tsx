import { ArrowLeft, Calendar, FileText, Receipt, Download, Phone, Mail, MapPin } from 'lucide-react';

interface PatientProfileProps {
  patientId: string | null;
  onBack: () => void;
}

export default function PatientProfile({ patientId, onBack }: PatientProfileProps) {
  const patient = {
    id: patientId || 'PT-001',
    name: 'John Smith',
    age: 45,
    gender: 'Male',
    bloodGroup: 'A+',
    phone: '+1 234-567-8901',
    email: 'john.smith@email.com',
    address: '123 Main St, New York, NY 10001',
    emergencyContact: 'Jane Smith (Spouse) - +1 234-567-8902',
    insurance: 'Blue Cross - Policy #BC123456',
    allergies: 'Penicillin, Peanuts',
    conditions: 'Hypertension, Type 2 Diabetes',
  };

  const visitHistory = [
    { date: '2024-12-10', doctor: 'Dr. Sarah Johnson', department: 'Cardiology', reason: 'Regular checkup', status: 'Completed' },
    { date: '2024-11-15', doctor: 'Dr. Michael Chen', department: 'General Medicine', reason: 'Follow-up consultation', status: 'Completed' },
    { date: '2024-10-05', doctor: 'Dr. Sarah Johnson', department: 'Cardiology', reason: 'BP monitoring', status: 'Completed' },
  ];

  const prescriptions = [
    { date: '2024-12-10', doctor: 'Dr. Sarah Johnson', medication: 'Lisinopril 10mg', duration: '30 days' },
    { date: '2024-12-10', doctor: 'Dr. Sarah Johnson', medication: 'Metformin 500mg', duration: '30 days' },
  ];

  const labReports = [
    { date: '2024-12-09', test: 'Complete Blood Count', status: 'Ready', result: 'Normal' },
    { date: '2024-12-09', test: 'Lipid Profile', status: 'Ready', result: 'Elevated LDL' },
    { date: '2024-11-14', test: 'HbA1c Test', status: 'Ready', result: '6.8%' },
  ];

  const billingHistory = [
    { date: '2024-12-10', description: 'Consultation + Lab Tests', amount: '$250', status: 'Paid' },
    { date: '2024-11-15', description: 'Follow-up Consultation', amount: '$100', status: 'Paid' },
    { date: '2024-10-05', description: 'Consultation', amount: '$100', status: 'Paid' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Patient List
      </button>

      {/* Patient Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-[#FFF0EA] rounded-full flex items-center justify-center">
              <span className="text-2xl text-[#E0773B]">{patient.name.charAt(0)}</span>
            </div>
            <div>
              <h1 className="text-gray-900 mb-1">{patient.name}</h1>
              <p className="text-gray-600 mb-4">Patient ID: {patient.id}</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{patient.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{patient.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{patient.address}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#C96830] transition-colors">
              Book Appointment
            </button>
            <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
              Generate Bill
            </button>
          </div>
        </div>
      </div>

      {/* Demographics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-sm text-gray-600 mb-1">Age</div>
          <div className="text-2xl text-gray-900">{patient.age}Y</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-sm text-gray-600 mb-1">Gender</div>
          <div className="text-2xl text-gray-900">{patient.gender}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-sm text-gray-600 mb-1">Blood Group</div>
          <div className="text-2xl text-gray-900">{patient.bloodGroup}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-sm text-gray-600 mb-1">Total Visits</div>
          <div className="text-2xl text-gray-900">{visitHistory.length}</div>
        </div>
      </div>

      {/* Medical Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-gray-900 mb-4">Medical Information</h3>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-gray-600">Known Allergies:</span>
              <p className="text-gray-900">{patient.allergies}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Existing Conditions:</span>
              <p className="text-gray-900">{patient.conditions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-gray-900 mb-4">Additional Details</h3>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-gray-600">Emergency Contact:</span>
              <p className="text-gray-900">{patient.emergencyContact}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Insurance:</span>
              <p className="text-gray-900">{patient.insurance}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Visit History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-gray-900">Visit History</h2>
          <Calendar className="w-5 h-5 text-gray-400" />
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {visitHistory.map((visit, idx) => (
              <div key={idx} className="border-l-4 border-[#E0773B] pl-4 py-2">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-gray-900 mb-1">{visit.reason}</div>
                    <div className="text-sm text-gray-600">{visit.doctor} • {visit.department}</div>
                    <div className="text-sm text-gray-500">{visit.date}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                    {visit.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prescriptions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-gray-900">Prescriptions</h2>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {prescriptions.map((rx, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-gray-900 mb-1">{rx.medication}</div>
                  <div className="text-sm text-gray-600">Prescribed by {rx.doctor}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-500">{rx.date}</span>
                    <span className="text-sm text-[#E0773B]">{rx.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lab Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-gray-900">Lab Reports</h2>
            <Download className="w-5 h-5 text-gray-400" />
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {labReports.map((report, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-gray-900">{report.test}</div>
                    <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700">
                      {report.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">Result: {report.result}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-500">{report.date}</span>
                    <button className="text-sm text-[#E0773B] hover:text-[#C96830]">Download</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Billing History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-gray-900">Billing History</h2>
            <Receipt className="w-5 h-5 text-gray-400" />
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {billingHistory.map((bill, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-gray-900">{bill.description}</div>
                    <div className="text-sm text-gray-500">{bill.date}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-gray-900">{bill.amount}</div>
                    <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                      {bill.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}