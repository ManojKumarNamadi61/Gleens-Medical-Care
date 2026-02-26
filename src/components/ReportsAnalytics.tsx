import { BarChart3, Download, Calendar, TrendingUp, Users, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function ReportsAnalytics() {
  const patientData = [
    { name: 'Mon', patients: 45 },
    { name: 'Tue', patients: 52 },
    { name: 'Wed', patients: 48 },
    { name: 'Thu', patients: 61 },
    { name: 'Fri', patients: 55 },
    { name: 'Sat', patients: 38 },
    { name: 'Sun', patients: 25 },
  ];

  const revenueData = [
    { name: 'Mon', revenue: 4500 },
    { name: 'Tue', revenue: 5200 },
    { name: 'Wed', revenue: 4800 },
    { name: 'Thu', revenue: 6100 },
    { name: 'Fri', revenue: 5500 },
    { name: 'Sat', revenue: 3800 },
    { name: 'Sun', revenue: 2500 },
  ];

  const departmentData = [
    { name: 'Cardiology', value: 120, color: '#E0773B' },
    { name: 'Orthopedics', value: 95, color: '#10B981' },
    { name: 'Neurology', value: 80, color: '#F59E0B' },
    { name: 'General Medicine', value: 145, color: '#8B5CF6' },
    { name: 'Pediatrics', value: 110, color: '#EC4899' },
  ];

  const doctorWiseData = [
    { doctor: 'Dr. Sarah Johnson', patients: 45, revenue: 6750 },
    { doctor: 'Dr. Michael Chen', patients: 38, revenue: 4560 },
    { doctor: 'Dr. Priya Patel', patients: 32, revenue: 4480 },
    { doctor: 'Dr. James Wilson', patients: 52, revenue: 5200 },
    { doctor: 'Dr. Emily Rodriguez', patients: 41, revenue: 4510 },
  ];

  const summaryStats = [
    { label: 'Total Patients', value: '324', change: '+12%', icon: Users, color: 'bg-[#E0773B]' },
    { label: 'Total Revenue', value: '$32,400', change: '+8%', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Appointments', value: '289', change: '+15%', icon: Calendar, color: 'bg-purple-500' },
    { label: 'Avg. per Patient', value: '$100', change: '+3%', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 md:mb-8 mt-16 lg:mt-0">
        <div>
          <h1 className="text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">View detailed reports and statistics</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <button className="bg-[#E0773B] text-white px-6 py-2 rounded-lg hover:bg-[#C96830] transition-colors flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {summaryStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Daily Patient Count */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300} minWidth={0} minHeight={300}>
            <BarChart data={patientData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Bar dataKey="patients" fill="#E0773B" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Revenue Overview</h2>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300} minWidth={0} minHeight={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#6b7280" />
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Department Distribution</h2>
          </div>
          <ResponsiveContainer width="100%" height={300} minWidth={0} minHeight={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {departmentData.map((dept, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }}></div>
                  <span className="text-gray-700">{dept.name}</span>
                </div>
                <span className="text-gray-900">{dept.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Doctor-wise Performance */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Doctor-wise Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm text-gray-700">Doctor Name</th>
                  <th className="px-6 py-3 text-center text-sm text-gray-700">Patients</th>
                  <th className="px-6 py-3 text-right text-sm text-gray-700">Revenue</th>
                  <th className="px-6 py-3 text-right text-sm text-gray-700">Avg/Patient</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {doctorWiseData.map((doctor, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{doctor.doctor}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-center">{doctor.patients}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right">${doctor.revenue}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right">
                      ${(doctor.revenue / doctor.patients).toFixed(0)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50">
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">Total</td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-center">
                    {doctorWiseData.reduce((sum, d) => sum + d.patients, 0)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 text-right">
                    ${doctorWiseData.reduce((sum, d) => sum + d.revenue, 0)}
                  </td>
                  <td className="px-6 py-4"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}