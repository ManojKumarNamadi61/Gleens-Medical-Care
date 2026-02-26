import { useState } from 'react';
import { ArrowLeft, Phone, Mail, MapPin, Edit, Star, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DepartmentViewProps {
  departmentId: string;
  onBack: () => void;
  onEdit: () => void;
}

export default function DepartmentView({ departmentId, onBack, onEdit }: DepartmentViewProps) {
  const { getDepartmentById } = useAppData();
  const department = getDepartmentById(departmentId);
  const [activeTab, setActiveTab] = useState<'monthly' | 'yearly'>('monthly');

  if (!department) {
    return (
      <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-[#f9fafb]">
        <div className="text-center py-12">
          <p className="text-[#6b7280] text-lg">Department not found</p>
          <button
            onClick={onBack}
            className="mt-4 px-6 py-2 bg-[#E0773B] text-white rounded-lg hover:bg-[#C96632] transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Mock data for charts
  const patientsData = [
    { month: 'Jan', in: 210, out: 180 },
    { month: 'Feb', in: 280, out: 250 },
    { month: 'Mar', in: 350, out: 310 },
    { month: 'Apr', in: 420, out: 380 },
    { month: 'May', in: 380, out: 350 },
    { month: 'Jun', in: 450, out: 410 },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 35000 },
    { month: 'Feb', revenue: 42000 },
    { month: 'Mar', revenue: 45000 },
    { month: 'Apr', revenue: 38000 },
    { month: 'May', revenue: 48000 },
    { month: 'Jun', revenue: 50000 },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 min-h-screen bg-[#f9fafb]">
      {/* Header */}
      <div className="mb-6 mt-16 lg:mt-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#6b7280] hover:text-[#101828] mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>All Department</span>
        </button>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1 h-6 bg-[#E0773B] rounded-full" />
          <h2 className="text-lg text-[#E0773B]">Departments</h2>
        </div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-2xl md:text-3xl text-[#101828]">{department.name}</h1>
          <div className="text-sm text-[#6b7280]">
            Last Update: Jan 2024-Oct 2024
          </div>
        </div>
      </div>

      {/* Stats Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Department Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#101828] font-medium">Department Statistics</h3>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#10b981]/10 text-[#10b981] text-sm">
                <div className="w-2 h-2 bg-[#10b981] rounded-full" />
                Patient In
              </button>
              <button className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#f59e0b]/10 text-[#f59e0b] text-sm">
                <div className="w-2 h-2 bg-[#f59e0b] rounded-full" />
                Patient Out
              </button>
            </div>
          </div>
          <div className="h-64 min-h-[256px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={patientsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line type="monotone" dataKey="in" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} />
                <Line type="monotone" dataKey="out" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Revenue */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#101828] font-medium">Department Revenue</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('monthly')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  activeTab === 'monthly' ? 'bg-[#E0773B]/10 text-[#E0773B]' : 'text-[#6b7280] hover:bg-gray-100'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>
          <div className="h-64 min-h-[256px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                  formatter={(value) => `$${value}`}
                />
                <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Department Head and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Head */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-[#101828] font-medium mb-6">Department Head</h3>
          
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#E0773B] to-[#C96632] flex items-center justify-center text-white text-2xl font-semibold mb-4">
              {department.headName?.split(' ').map(n => n[0]).join('') || 'DH'}
            </div>
            <h4 className="text-[#101828] font-medium text-lg mb-1">{department.headName || 'Not Assigned'}</h4>
            <p className="text-[#6b7280] text-sm">Dept. Head-{department.name}</p>
          </div>

          {department.headPhone && (
            <div className="flex items-center gap-3 mb-3 p-3 bg-[#f9fafb] rounded-lg">
              <Phone className="w-4 h-4 text-[#6b7280]" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6b7280] mb-1">Phone Number</p>
                <p className="text-sm text-[#101828] truncate">{department.headPhone}</p>
              </div>
            </div>
          )}

          {department.headEmail && (
            <div className="flex items-center gap-3 mb-3 p-3 bg-[#f9fafb] rounded-lg">
              <Mail className="w-4 h-4 text-[#6b7280]" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6b7280] mb-1">Email Address</p>
                <p className="text-sm text-[#101828] truncate">{department.headEmail}</p>
              </div>
            </div>
          )}

          {department.headAddress && (
            <div className="flex items-center gap-3 mb-6 p-3 bg-[#f9fafb] rounded-lg">
              <MapPin className="w-4 h-4 text-[#6b7280]" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#6b7280] mb-1">Address</p>
                <p className="text-sm text-[#101828]">{department.headAddress}</p>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button className="flex-1 px-4 py-2 bg-[#E0773B] text-white rounded-lg hover:bg-[#C96632] transition-colors text-sm">
              Book
            </button>
            <button 
              onClick={onEdit}
              className="flex-1 px-4 py-2 border border-[#E5E7EB] text-[#101828] rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Edit
            </button>
          </div>
        </div>

        {/* Department Details */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#101828] font-medium">Department Details</h3>
            <button 
              onClick={onEdit}
              className="flex items-center gap-2 text-[#6b7280] hover:text-[#101828] transition-colors"
            >
              <span className="text-sm">Edit</span>
              <Edit className="w-4 h-4" />
            </button>
          </div>

          {/* Department Icon and Name */}
          <div className="flex items-center gap-4 mb-6 p-4 bg-[#f9fafb] rounded-lg">
            <div 
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${department.color}15`, color: department.color }}
            >
              ❤️
            </div>
            <div className="flex-1">
              <h4 className="text-[#101828] font-medium text-lg mb-1">{department.name}</h4>
              <p className="text-[#6b7280] text-sm">{department.description}</p>
            </div>
          </div>

          {/* Department Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {department.location && (
              <div className="p-4 bg-[#f9fafb] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#6b7280]" />
                  <p className="text-xs text-[#6b7280]">Hospital Location</p>
                </div>
                <p className="text-sm text-[#101828]">{department.location}</p>
              </div>
            )}

            {department.floorLevel && (
              <div className="p-4 bg-[#f9fafb] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-[#6b7280]" />
                  <p className="text-xs text-[#6b7280]">Floor Level</p>
                </div>
                <p className="text-sm text-[#101828]">Floor {department.floorLevel}, Ward 11</p>
              </div>
            )}

            {department.admissionDate && (
              <div className="p-4 bg-[#f9fafb] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#6b7280]" />
                  <p className="text-xs text-[#6b7280]">Admission Date</p>
                </div>
                <p className="text-sm text-[#101828]">{new Date(department.admissionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
            )}

            <div className="p-4 bg-[#f9fafb] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-[#6b7280]" />
                <p className="text-xs text-[#6b7280]">Staff Count</p>
              </div>
              <p className="text-sm text-[#101828]">{department.staffCount || 0} members</p>
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h4 className="text-[#101828] font-medium mb-4">Reviews</h4>
            <div className="space-y-4">
              {department.reviews && department.reviews.length > 0 ? (
                department.reviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="p-4 bg-[#f9fafb] rounded-lg">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center text-white font-medium">
                        {review.reviewerName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h5 className="text-[#101828] font-medium">{review.reviewerName}</h5>
                          <span className="text-xs text-[#6b7280]">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${i < review.rating ? 'fill-[#fbbf24] text-[#fbbf24]' : 'text-[#d1d5db]'}`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-[#6b7280]">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-[#6b7280] text-sm">No reviews yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
