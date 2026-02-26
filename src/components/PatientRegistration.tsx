import { useState } from 'react';
import { X, Upload, Save, CheckCircle, ChevronDown } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { toast } from 'sonner';

interface PatientRegistrationProps {
  onComplete: () => void;
}

export default function PatientRegistration({ onComplete }: PatientRegistrationProps) {
  const { addPatient, doctors } = useAppData();
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    // Section 1: Personal Information
    fullName: '',
    gender: '',
    dateOfBirth: '',
    mobileNumber: '',
    email: '',
    profilePhoto: null as File | null,
    
    // Section 2: Address & Contact
    fullAddress: '',
    city: '',
    state: '',
    pincode: '',
    emergencyContactPerson: '',
    emergencyContactNumber: '',
    
    // Section 3: Medical Details
    bloodGroup: '',
    existingDiabetes: false,
    existingThyroid: false,
    existingOther: '',
    hypertension: false,
    heartIssues: false,
    asthma: false,
    allergies: '',
    pastSurgeries: '',
    currentMedications: '',
    
    // Section 4: Visit & Clinic Info
    patientType: 'new',
    consultingDoctor: '',
    visitReason: '',
    preferredVisitType: 'offline',
    
    // Section 5: Login & Access
    username: '',
    accountStatus: 'active',
    password: '',
    confirmPassword: '',
    
    // Section 6: Additional
    additionalComments: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, profilePhoto: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName || !formData.mobileNumber) {
      toast.error('Please fill in required personal information');
      return;
    }
    
    if (!formData.fullAddress || !formData.city || !formData.state || !formData.pincode) {
      toast.error('Please fill in complete address details');
      return;
    }
    
    if (!formData.emergencyContactPerson || !formData.emergencyContactNumber) {
      toast.error('Please provide emergency contact details');
      return;
    }
    
    if (!formData.username || !formData.password || !formData.confirmPassword) {
      toast.error('Please provide login credentials');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    // Calculate age from date of birth
    let age = 0;
    if (formData.dateOfBirth) {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
    }
    
    // Add patient
    addPatient({
      name: formData.fullName,
      age: age || 0,
      gender: formData.gender || 'not specified',
      phone: formData.mobileNumber,
      email: formData.email,
      bloodGroup: formData.bloodGroup,
      address: `${formData.fullAddress}, ${formData.city}, ${formData.state} ${formData.pincode}`,
      lastVisit: new Date().toISOString().split('T')[0],
      doctor: doctors.find(d => d.id === formData.consultingDoctor)?.name || 'Not Assigned',
      status: formData.accountStatus
    });
    
    toast.success('Patient registered successfully!');
    setShowSuccess(true);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#e5e7eb] mt-16 lg:mt-0">
          <div>
            <h1 className="text-2xl text-[#101828]">Register New Patient</h1>
            <p className="text-[#6b7280] text-sm mt-1">Add patient information to the system</p>
          </div>
          <button
            onClick={onComplete}
            className="text-[#6b7280] hover:text-[#101828] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {showSuccess && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <div>
              <p className="text-green-800 font-medium">Patient Registered Successfully!</p>
              <p className="text-green-600 text-sm">Redirecting...</p>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Personal Information */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                1
              </div>
              <h3 className="text-[#101828]">Personal Information</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Gender *</label>
                  <div className="relative">
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                  className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Address & Contact */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                2
              </div>
              <h3 className="text-[#101828]">Address & Emergency Contact</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Full Address *</label>
                <textarea
                  name="fullAddress"
                  value={formData.fullAddress}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  required
                  rows={3}
                  className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Emergency Contact Person *</label>
                  <input
                    type="text"
                    name="emergencyContactPerson"
                    value={formData.emergencyContactPerson}
                    onChange={handleChange}
                    placeholder="Enter contact person name"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Emergency Contact Number *</label>
                  <input
                    type="tel"
                    name="emergencyContactNumber"
                    value={formData.emergencyContactNumber}
                    onChange={handleChange}
                    placeholder="Enter emergency number"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Medical Details */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                3
              </div>
              <h3 className="text-[#101828]">Medical Details</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Blood Group *</label>
                <div className="relative">
                  <select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    required
                    className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Existing Medical Conditions</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="existingDiabetes"
                      checked={formData.existingDiabetes}
                      onChange={handleChange}
                      className="w-4 h-4 text-[#00bc7d] rounded focus:ring-[#E0773B]"
                      style={{ accentColor: '#00bc7d' }}
                    />
                    <span className="text-[#4a5565] text-sm">Diabetes</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="hypertension"
                      checked={formData.hypertension}
                      onChange={handleChange}
                      className="w-4 h-4 text-[#00bc7d] rounded focus:ring-[#E0773B]"
                      style={{ accentColor: '#00bc7d' }}
                    />
                    <span className="text-[#4a5565] text-sm">Hypertension</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="asthma"
                      checked={formData.asthma}
                      onChange={handleChange}
                      className="w-4 h-4 text-[#00bc7d] rounded focus:ring-[#E0773B]"
                      style={{ accentColor: '#00bc7d' }}
                    />
                    <span className="text-[#4a5565] text-sm">Asthma</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Known Allergies</label>
                  <textarea
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                    placeholder="List any known allergies"
                    rows={3}
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Current Medications</label>
                  <textarea
                    name="currentMedications"
                    value={formData.currentMedications}
                    onChange={handleChange}
                    placeholder="List current medications"
                    rows={3}
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Visit Information */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                4
              </div>
              <h3 className="text-[#101828]">Visit Information</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Consulting Doctor</label>
                  <div className="relative">
                    <select
                      name="consultingDoctor"
                      value={formData.consultingDoctor}
                      onChange={handleChange}
                      className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="">Select Doctor</option>
                      {doctors.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                          {doctor.name} - {doctor.specialization}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Visit Type</label>
                  <div className="relative">
                    <select
                      name="preferredVisitType"
                      value={formData.preferredVisitType}
                      onChange={handleChange}
                      className="w-full px-3 pr-10 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="offline">In-Person Visit</option>
                      <option value="online">Video Consultation</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Reason for Visit</label>
                <textarea
                  name="visitReason"
                  value={formData.visitReason}
                  onChange={handleChange}
                  placeholder="Describe the reason for visit"
                  rows={4}
                  className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Login & Access */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                5
              </div>
              <h3 className="text-[#101828]">Login & Access</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Username *</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter username"
                    required
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Account Status</label>
                  <div className="flex gap-6 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accountStatus"
                        value="active"
                        checked={formData.accountStatus === 'active'}
                        onChange={handleChange}
                        className="w-4 h-4 text-[#00bc7d] focus:ring-[#E0773B]"
                        style={{ accentColor: '#00bc7d' }}
                      />
                      <span className="text-[#4a5565] text-sm">Active</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accountStatus"
                        value="inactive"
                        checked={formData.accountStatus === 'inactive'}
                        onChange={handleChange}
                        className="w-4 h-4 text-[#00bc7d] focus:ring-[#E0773B]"
                        style={{ accentColor: '#00bc7d' }}
                      />
                      <span className="text-[#4a5565] text-sm">Inactive</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                    minLength={6}
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                  <p className="text-xs text-[#6b7280]">Password must be at least 6 characters</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Confirm Password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    required
                    minLength={6}
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="button"
              onClick={onComplete}
              className="flex-1 px-6 py-3 border border-[#e5e7eb] text-[#101828] rounded-lg hover:bg-[#f9fafb] transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-[#E0773B] hover:bg-[#c96632] text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Register Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}