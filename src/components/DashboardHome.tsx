import { 
  Users, 
  Calendar, 
  TrendingUp,
  UserPlus,
  CalendarPlus,
  Activity,
  Eye,
  ArrowUpRight,
  Stethoscope,
  ChevronRight,
  Dot,
  Download,
  FileText,
  DollarSign,
  MoreVertical
} from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { motion } from 'motion/react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardHomeProps {
  onAddPatient: () => void;
  onViewDoctors: () => void;
  onViewDoctor: (doctorId: string) => void;
  onViewPatient?: (patientId: string) => void;
}

export default function DashboardHome({ onAddPatient, onViewDoctors, onViewDoctor, onViewPatient }: DashboardHomeProps) {
  const { doctors, patients, appointments, payments } = useAppData();

  // Calculate today's stats
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(apt => apt.date === today);
  const availableDoctors = doctors.filter(d => d.availability === 'Available').length;

  // Billing data for donut chart
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const billingData = [
    { name: 'Consultation', value: 150, color: '#10b981' },
    { name: 'Lab Tests', value: 120, color: '#E0773B' },
    { name: 'Surgery', value: 350, color: '#6366f1' },
    { name: 'Diagnostic Tests', value: 180, color: '#f59e0b' },
  ];

  // Patient arrival statistics - weekly data
  const patientArrivalData = [
    { day: 'Mon', actual: 210, target: 180 },
    { day: 'Tue', actual: 280, target: 240 },
    { day: 'Wed', actual: 350, target: 310 },
    { day: 'Thu', actual: 420, target: 380 },
    { day: 'Fri', actual: 380, target: 370 },
    { day: 'Sat', actual: 510, target: 450 },
    { day: 'Sun', actual: 630, target: 590 },
  ];

  // Surgeries performed - monthly data
  const surgeriesData = [
    { name: 'W1', routine: 12, emergency: 8 },
    { name: 'W2', routine: 15, emergency: 6 },
    { name: 'W3', routine: 18, emergency: 10 },
    { name: 'W4', routine: 14, emergency: 7 },
  ];

  // Report pie chart data
  const reportData = [
    { name: 'Urgent', value: 35, color: '#E0773B' },
    { name: 'Moderate', value: 25, color: '#f59e0b' },
    { name: 'Low', value: 15, color: '#10b981' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <motion.div 
      className="p-4 md:p-6 lg:p-8 min-h-screen bg-[#f9fafb]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="mb-6 mt-16 lg:mt-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl text-[#101828] mb-1">Dashboard</h1>
            <p className="text-[#6b7280] text-sm">Last Update: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border border-[#e5e7eb] text-[#101828] px-4 py-2 rounded-lg hover:border-[#E0773B] transition-all duration-200 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export to CSV</span>
              <span className="sm:hidden">Export</span>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#E0773B] text-white px-4 py-2 rounded-lg hover:bg-[#c96632] transition-all duration-200 flex items-center gap-2 shadow-lg shadow-[#E0773B]/20"
            >
              <FileText className="w-4 h-4" />
              Generate Report
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Top Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
        {/* Billing Insights Card */}
        <motion.div 
          whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
          className="bg-white rounded-xl border border-[#e5e7eb] p-6 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#10b981]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-[#10b981]" />
              </div>
              <h3 className="text-[#101828] font-medium">Billing Insights</h3>
            </div>
            <button className="text-[#6b7280] hover:text-[#101828] transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <div className="space-y-2 mb-4">
                {billingData.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-[#6b7280]">{item.name}</span>
                    </div>
                    <span className="text-[#101828] font-medium">${item.value.toFixed(2)}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="w-24 h-24 flex-shrink-0 ml-4 min-w-[96px] min-h-[96px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={billingData}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={40}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {billingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 border-t border-[#e5e7eb]">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6b7280]">Total Revenue</span>
              <span className="text-xl text-[#101828] font-semibold">${totalRevenue.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>

        {/* Patient Record Card */}
        <motion.div 
          whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
          className="bg-white rounded-xl border border-[#e5e7eb] p-6 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#6366f1]/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-[#6366f1]" />
              </div>
              <h3 className="text-[#101828] font-medium">Patient Record</h3>
            </div>
            <button className="text-[#6b7280] hover:text-[#101828] transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-6">
            <div className="text-5xl text-[#101828] font-bold mb-2">{patients.length}</div>
            <div className="flex items-center gap-2 text-sm text-[#10b981]">
              <TrendingUp className="w-4 h-4" />
              <span>+142 increased vs last month</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#f9fafb] rounded-lg p-3">
              <div className="text-xs text-[#6b7280] mb-1">IPD Inpatients</div>
              <div className="text-lg text-[#101828] font-semibold">120</div>
            </div>
            <div className="bg-[#f9fafb] rounded-lg p-3">
              <div className="text-xs text-[#6b7280] mb-1">OPD Inpatients</div>
              <div className="text-lg text-[#101828] font-semibold">{patients.length - 120}</div>
            </div>
          </div>
        </motion.div>

        {/* Surgeries Performed Card */}
        <motion.div 
          whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
          className="bg-white rounded-xl border border-[#e5e7eb] p-6 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#E0773B]/10 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#E0773B]" />
              </div>
              <h3 className="text-[#101828] font-medium">Surgeries Performed</h3>
            </div>
            <button className="text-[#6b7280] hover:text-[#101828] transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-xs text-[#6b7280] mb-1 flex items-center gap-1">
                <div className="w-2 h-2 bg-[#E0773B] rounded-full"></div>
                Routine
              </div>
              <div className="text-2xl text-[#101828] font-bold">720</div>
              <div className="text-xs text-[#10b981]">+12% vs last month</div>
            </div>
            <div>
              <div className="text-xs text-[#6b7280] mb-1 flex items-center gap-1">
                <div className="w-2 h-2 bg-[#6366f1] rounded-full"></div>
                Emergency
              </div>
              <div className="text-2xl text-[#101828] font-bold">480</div>
              <div className="text-xs text-[#10b981]">+8% vs last month</div>
            </div>
          </div>

          <div className="h-24 min-h-[96px]">
            <ResponsiveContainer width="100%" height="100%" minHeight={96}>
              <BarChart data={surgeriesData}>
                <Bar dataKey="routine" fill="#E0773B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="emergency" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>

      {/* Doctor Availability Section */}
      <motion.div variants={itemVariants} className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg text-[#101828] font-semibold">Doctor Availability</h2>
          <button 
            onClick={onViewDoctors}
            className="text-[#E0773B] hover:text-[#c96632] text-sm flex items-center gap-1 transition-colors"
          >
            See All Doctors
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {doctors.slice(0, 4).map((doctor, idx) => {
            const isAvailable = doctor.availability === 'Available';
            
            return (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                className="bg-white rounded-xl border border-[#e5e7eb] p-5 transition-all duration-300 group cursor-pointer"
                onClick={() => onViewDoctor(doctor.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white text-lg font-semibold">
                      {doctor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      isAvailable ? 'bg-[#10b981]' : 'bg-[#6b7280]'
                    }`}></div>
                  </div>
                  <button className="text-[#6b7280] hover:text-[#101828] transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <h3 className="text-[#101828] font-medium mb-1 group-hover:text-[#E0773B] transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-sm text-[#6b7280] mb-3">{doctor.specialization}</p>
                
                <div className="text-xs text-[#6b7280] mb-3">
                  {isAvailable ? `Available for consultation` : `Specialist in child care`}
                </div>

                <div className="pt-3 border-t border-[#e5e7eb]">
                  {isAvailable ? (
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#E0773B] text-white py-2 rounded-lg text-sm hover:bg-[#c96632] transition-colors"
                    >
                      Book Appointment
                    </motion.button>
                  ) : (
                    <button className="w-full bg-[#f9fafb] text-[#6b7280] py-2 rounded-lg text-sm cursor-not-allowed">
                      Currently Away
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Patient Arrival Statistics */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#e5e7eb] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-[#101828] font-semibold mb-1">Patient Arrival Statistics</h3>
              <p className="text-sm text-[#6b7280]">April 2024</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#10b981] rounded-full"></div>
                <span className="text-[#6b7280]">Arrived Out</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#f59e0b] rounded-full"></div>
                <span className="text-[#6b7280]">Arrived In</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#10b981]/5 rounded-lg p-4">
                <div className="text-sm text-[#6b7280] mb-1">Patient In</div>
                <div className="text-3xl text-[#101828] font-bold">350</div>
              </div>
              <div className="bg-[#f59e0b]/5 rounded-lg p-4">
                <div className="text-sm text-[#6b7280] mb-1">Patient Out</div>
                <div className="text-3xl text-[#101828] font-bold">211</div>
              </div>
            </div>
          </div>

          <div className="h-64 min-h-[256px]">
            <ResponsiveContainer width="100%" height="100%" minHeight={256}>
              <LineChart data={patientArrivalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#f59e0b" 
                  strokeWidth={2}
                  dot={{ fill: '#f59e0b', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-4 border-t border-[#e5e7eb]">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6b7280]" />
                <span className="text-[#6b7280]">Date Range:</span>
              </div>
              <span className="text-[#101828] font-medium">Jan 2024-Oct 2024</span>
            </div>
          </div>
        </div>

        {/* Report Card */}
        <div className="bg-white rounded-xl border border-[#e5e7eb] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#101828] font-semibold">Report</h3>
            <button className="text-[#E0773B] hover:text-[#c96632] text-sm flex items-center gap-1 transition-colors">
              + Add Report
            </button>
          </div>

          <div className="flex items-center justify-center mb-6">
            <div className="relative w-40 h-40 min-w-[160px] min-h-[160px]">
              <ResponsiveContainer width="100%" height="100%" minWidth={160} minHeight={160}>
                <PieChart>
                  <Pie
                    data={reportData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {reportData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl text-[#101828] font-bold">75%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {reportData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center justify-between p-3 bg-[#f9fafb] rounded-lg hover:bg-[#f3f4f6] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-[#101828]">{item.name}</span>
                </div>
                <span className="text-sm text-[#6b7280] font-medium">{item.value}% done</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Patient List Table */}
      <motion.div variants={itemVariants} className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e5e7eb] bg-[#fafafa]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-lg text-[#101828] font-semibold">Patient List</h2>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-[#6b7280] hover:text-[#101828] text-sm flex items-center gap-2 transition-colors">
                <Users className="w-4 h-4" />
                Sort by
              </button>
              <button className="text-[#6b7280] hover:text-[#101828] text-sm flex items-center gap-2 transition-colors">
                <FileText className="w-4 h-4" />
                Filter
              </button>
              <button className="text-[#6b7280] hover:text-[#101828] text-sm flex items-center gap-2 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb]">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Patient Name
                </th>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  ID Number
                </th>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Admission Date
                </th>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Age
                </th>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Diagnose
                </th>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs text-[#6b7280] font-medium uppercase tracking-wider">
                  Room Number
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {patients.slice(0, 5).map((patient, idx) => (
                <motion.tr
                  key={patient.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => onViewPatient && onViewPatient(patient.id)}
                  className="hover:bg-[#f9fafb] transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white text-xs font-semibold">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-[#101828] group-hover:text-[#E0773B] transition-colors">
                        {patient.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">
                    {patient.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">
                    {patient.lastVisit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">
                    General Medicine
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 bg-[#10b981]/10 text-[#10b981] rounded-full text-xs font-medium">
                      ● Active
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">
                    {200 + idx}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-[#e5e7eb]">
          {patients.slice(0, 5).map((patient, idx) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onViewPatient && onViewPatient(patient.id)}
              className="p-4 hover:bg-[#f9fafb] transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#E0773B] to-[#c96632] rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {patient.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[#101828] font-medium mb-1">{patient.name}</h4>
                  <p className="text-sm text-[#6b7280]">{patient.id}</p>
                </div>
                <span className="px-2 py-1 bg-[#10b981]/10 text-[#10b981] rounded-full text-xs font-medium">
                  Active
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-[#6b7280]">Age:</span>
                  <span className="text-[#101828] ml-1">{patient.age}</span>
                </div>
                <div>
                  <span className="text-[#6b7280]">Room:</span>
                  <span className="text-[#101828] ml-1">{200 + idx}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}