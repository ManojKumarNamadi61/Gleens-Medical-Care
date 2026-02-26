import { ArrowLeft, Mail, Phone, Award, Calendar, Users, TrendingUp, Activity, Clock, DollarSign, Star, Smartphone } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DoctorProfile360Props {
  doctorId: string;
  onBack: () => void;
}

export default function DoctorProfile360({ doctorId, onBack }: DoctorProfile360Props) {
  const doctor = {
    id: doctorId,
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    qualification: 'MD, FACC, FESC',
    registrationNumber: 'MCI-12345',
    experience: '15 years',
    phone: '+1 234-567-8901',
    email: 'sarah.johnson@hospital.com',
    consultationFee: '$150',
    opdTimings: 'Mon-Fri: 9 AM - 2 PM',
    joinedDate: '2020-01-15',
    appUsername: 'sarah.johnson@hsp',
    status: 'active'
  };

  const performanceMetrics = {
    totalPatients: 450,
    patientsThisMonth: 68,
    averageRating: 4.8,
    totalReviews: 245,
    completedConsultations: 420,
    averageConsultationTime: '18 mins',
    revenueThisMonth: '$10,200',
    revenueTotal: '$67,500',
  };

  const weeklyPatients = [
    { day: 'Mon', patients: 12 },
    { day: 'Tue', patients: 15 },
    { day: 'Wed', patients: 10 },
    { day: 'Thu', patients: 14 },
    { day: 'Fri', patients: 11 },
    { day: 'Sat', patients: 6 },
  ];

  const monthlyRevenue = [
    { month: 'Jul', revenue: 9500 },
    { month: 'Aug', revenue: 10200 },
    { month: 'Sep', revenue: 11000 },
    { month: 'Oct', revenue: 9800 },
    { month: 'Nov', revenue: 10500 },
    { month: 'Dec', revenue: 10200 },
  ];

  const recentActivity = [
    { date: '2024-12-16 10:30 AM', action: 'Completed consultation', patient: 'PT-001' },
    { date: '2024-12-16 09:45 AM', action: 'Updated case sheet', patient: 'PT-005' },
    { date: '2024-12-16 09:15 AM', action: 'Prescribed medication', patient: 'PT-012' },
    { date: '2024-12-15 02:00 PM', action: 'App login', patient: '-' },
  ];

  const currentPatientLoad = [
    { id: 'PT-001', name: 'John Smith', token: 'C-01', status: 'In Consultation' },
    { id: 'PT-003', name: 'Robert Wilson', token: 'C-02', status: 'Waiting' },
    { id: 'PT-008', name: 'Mary Johnson', token: 'C-03', status: 'Waiting' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-dark mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Doctor List
      </button>

      {/* Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-3xl text-primary">{doctor.name.split(' ')[1].charAt(0)}</span>
            </div>
            <div>
              <h1 className="text-dark mb-1">{doctor.name}</h1>
              <p className="text-gray-600 mb-1">{doctor.qualification}</p>
              <p className="text-primary mb-3">{doctor.specialization}</p>
              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">{doctor.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">{doctor.email}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              <span className="text-2xl text-dark">{performanceMetrics.averageRating}</span>
              <span className="text-sm text-gray-600">({performanceMetrics.totalReviews} reviews)</span>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl text-dark mb-1">{performanceMetrics.totalPatients}</div>
          <div className="text-sm text-gray-600">Total Patients</div>
          <div className="text-xs text-green-600 mt-2">+{performanceMetrics.patientsThisMonth} this month</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <Activity className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl text-dark mb-1">{performanceMetrics.completedConsultations}</div>
          <div className="text-sm text-gray-600">Consultations</div>
          <div className="text-xs text-gray-500 mt-2">Avg: {performanceMetrics.averageConsultationTime}</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl text-dark mb-1">{performanceMetrics.revenueThisMonth}</div>
          <div className="text-sm text-gray-600">Revenue This Month</div>
          <div className="text-xs text-gray-500 mt-2">Total: {performanceMetrics.revenueTotal}</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <Award className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-3xl text-dark mb-1">{doctor.experience}</div>
          <div className="text-sm text-gray-600">Experience</div>
          <div className="text-xs text-gray-500 mt-2">Since {doctor.joinedDate}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Weekly Patient Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-dark mb-4">Weekly Patient Load</h3>
          <ResponsiveContainer width="100%" height={250} minWidth={0} minHeight={250}>
            <BarChart data={weeklyPatients}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Bar dataKey="patients" fill="#E0773B" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Current Patient Load */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-dark mb-4">Current Patient Queue</h3>
          <div className="space-y-3">
            {currentPatientLoad.map((patient) => (
              <div key={patient.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-dark text-sm">{patient.name}</span>
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
                    {patient.token}
                  </span>
                </div>
                <div className="text-xs text-gray-600">{patient.id}</div>
                <div className={`text-xs mt-1 ${
                  patient.status === 'In Consultation' ? 'text-primary' : 'text-yellow-600'
                }`}>
                  {patient.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-dark mb-4">6-Month Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250} minWidth={0} minHeight={250}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* App Activity & Recent Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-dark">App Activity</h3>
            <div className="flex items-center gap-2 text-sm">
              <Smartphone className="w-4 h-4 text-green-600" />
              <span className="text-green-600">Active Now</span>
            </div>
          </div>

          <div className="mb-4 p-3 bg-primary-50 border border-primary-200 rounded-lg">
            <div className="text-sm text-dark mb-1">App Username</div>
            <div className="text-sm text-primary">{doctor.appUsername}</div>
          </div>

          <h4 className="text-sm text-gray-700 mb-3">Recent Activity</h4>
          <div className="space-y-3">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="border-l-2 border-primary pl-3 py-1">
                <div className="text-sm text-dark">{activity.action}</div>
                <div className="text-xs text-gray-600 mt-1">
                  {activity.patient !== '-' && `Patient: ${activity.patient} • `}
                  {activity.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}