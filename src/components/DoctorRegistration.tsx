import { useState } from 'react';
import { Save, X, CheckCircle, Upload, ChevronDown } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

interface DoctorRegistrationProps {
  onComplete: () => void;
}

export default function DoctorRegistration({ onComplete }: DoctorRegistrationProps) {
  const { addDoctor } = useAppData();
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [customSpecialization, setCustomSpecialization] = useState('');
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    mobileNumber: '',
    profilePhoto: null as File | null,

    // Professional Details
    specialization: '',
    medicalCode: '',
    qualification: '',
    yearsOfExperience: '',
    medicalLicense: '',
    certificate: null as File | null,

    // Clinic & Practice Info
    clinicBranch: '',
    consultationType: [] as string[],
    consultationFee: '',
    followUpFee: '',
    videoConsultationFee: '',

    // Availability & Timings
    availableDays: [] as string[],
    morningTimingFrom: '',
    morningTimingTo: '',
    eveningTimingFrom: '',
    eveningTimingTo: '',
    breakTimeFrom: '',
    breakTimeTo: '',

    // Login & Access
    username: '',
    accountStatus: 'active',
    password: '',
    confirmPassword: '',

    // Additional (Optional)
    languagesKnown: '',
    doctorBio: '',
    digitalSignature: null as File | null,
  });

  const commonSpecializations = [
    'Cardiology',
    'Pediatrics', 
    'Orthopedics',
    'Dermatology',
    'Neurology',
    'General Medicine',
    'Gynecology',
    'ENT',
    'Ophthalmology',
    'Psychiatry',
    'Endocrinology',
    'Urology',
    'Gastroenterology',
    'Pulmonology',
    'Nephrology',
    'Oncology',
    'Radiology',
    'Anesthesiology',
    'Rheumatology',
    'Hematology'
  ];

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    // Personal Information
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^[\d\s-()]+$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Invalid mobile number format';
    }

    // Professional Details
    if (!formData.specialization) newErrors.specialization = 'Specialization is required';
    if (!formData.qualification.trim()) newErrors.qualification = 'Qualification is required';
    if (!formData.yearsOfExperience) newErrors.yearsOfExperience = 'Years of experience is required';
    if (!formData.medicalLicense.trim()) newErrors.medicalLicense = 'Medical license number is required';

    // Clinic & Practice Info
    if (!formData.clinicBranch) newErrors.clinicBranch = 'Clinic/Branch is required';
    if (formData.consultationType.length === 0) newErrors.consultationType = 'Select at least one consultation type';

    // Login & Access
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Format OPD timings
      const opdTimings = [];
      if (formData.morningTimingFrom && formData.morningTimingTo) {
        opdTimings.push(`Morning: ${formData.morningTimingFrom} - ${formData.morningTimingTo}`);
      }
      if (formData.eveningTimingFrom && formData.eveningTimingTo) {
        opdTimings.push(`Evening: ${formData.eveningTimingFrom} - ${formData.eveningTimingTo}`);
      }

      // Determine the specialization to use
      const finalSpecialization = formData.specialization === 'other' && customSpecialization.trim()
        ? customSpecialization.trim()
        : formData.specialization;

      // Add doctor to context
      addDoctor({
        name: formData.fullName,
        specialization: finalSpecialization.charAt(0).toUpperCase() + finalSpecialization.slice(1),
        qualification: formData.qualification,
        experience: `${formData.yearsOfExperience} years`,
        phone: formData.mobileNumber,
        email: formData.email,
        consultationFee: formData.consultationFee ? `$${formData.consultationFee}` : '$100',
        opdTimings: opdTimings.join(', ') || 'Mon-Fri: 9 AM - 5 PM',
        availability: formData.accountStatus === 'active' ? 'Available' : 'Unavailable',
        rating: 4.5,
        patients: 0,
        patientsToday: 0,
        totalPatients: 0,
        appLastActive: 'Just now',
        status: formData.accountStatus,
        department: finalSpecialization.charAt(0).toUpperCase() + finalSpecialization.slice(1)
      });

      setShowSuccess(true);
      setTimeout(() => {
        onComplete();
      }, 2000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleCheckboxChange = (name: string, value: string) => {
    const currentValues = formData[name as keyof typeof formData] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    setFormData({ ...formData, [name]: newValues });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0] || null;
    setFormData({ ...formData, [fieldName]: file });
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center max-w-md w-full">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl md:text-3xl text-[#101828] mb-3">Doctor Registered Successfully!</h2>
          <p className="text-[#4a5565] text-lg mb-2">
            Doctor ID: <span className="font-semibold text-[#E0773B]">DR-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</span>
          </p>
          <p className="text-[#4a5565] text-sm">
            The doctor profile has been created and saved to the system.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#e5e7eb] mt-16 lg:mt-0">
          <div>
            <h1 className="text-2xl text-[#101828]">Register New Doctor</h1>
            <p className="text-[#6b7280] text-sm mt-1">Add doctor information to the system</p>
          </div>
          <button
            onClick={onComplete}
            className="text-[#6b7280] hover:text-[#101828] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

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
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={`w-full px-3 py-3 border ${
                      errors.fullName ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Gender *</label>
                  <div className="relative">
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      className={`w-full px-3 pr-10 py-3 border ${
                        errors.gender ? 'border-red-500' : 'border-[#e5e7eb]'
                      } rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white`}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                  </div>
                  {errors.gender && <p className="text-xs text-red-500">{errors.gender}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    required
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    max={new Date().toISOString().split('T')[0]}
                    className={`w-full px-3 py-3 border ${
                      errors.dateOfBirth ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.dateOfBirth && <p className="text-xs text-red-500">{errors.dateOfBirth}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    required
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    className={`w-full px-3 py-3 border ${
                      errors.mobileNumber ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.mobileNumber && <p className="text-xs text-red-500">{errors.mobileNumber}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className={`w-full px-3 py-3 border ${
                    errors.email ? 'border-red-500' : 'border-[#e5e7eb]'
                  } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                />
                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Profile Photo</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'profilePhoto')}
                    className="hidden"
                    id="profilePhoto"
                  />
                  <label
                    htmlFor="profilePhoto"
                    className="flex items-center justify-between w-full px-3 py-3 border border-[#e5e7eb] rounded-lg cursor-pointer hover:bg-[#f9fafb] transition-colors"
                  >
                    <span className="text-[#717182] text-sm truncate">
                      {formData.profilePhoto ? formData.profilePhoto.name : 'Choose file'}
                    </span>
                    <Upload className="w-4 h-4 text-[#717182] flex-shrink-0 ml-2" />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Professional Details */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                2
              </div>
              <h3 className="text-[#101828]">Professional Details</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Specialization *</label>
                <div className="relative">
                  <select
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                    className={`w-full px-3 pr-10 py-3 border ${
                      errors.specialization ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none appearance-none bg-white`}
                  >
                    <option value="">Select Specialization</option>
                    {commonSpecializations.map((spec) => (
                      <option key={spec} value={spec.toLowerCase()}>{spec}</option>
                    ))}
                    <option value="other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182] pointer-events-none" />
                </div>
                {errors.specialization && <p className="text-xs text-red-500">{errors.specialization}</p>}
              </div>

              {formData.specialization === 'other' && (
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Custom Specialization</label>
                  <input
                    type="text"
                    value={customSpecialization}
                    onChange={(e) => setCustomSpecialization(e.target.value)}
                    placeholder="Enter specialization"
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Qualification *</label>
                  <input
                    type="text"
                    name="qualification"
                    required
                    value={formData.qualification}
                    onChange={handleChange}
                    placeholder="MBBS, MD, MS, DNB, etc."
                    className={`w-full px-3 py-3 border ${
                      errors.qualification ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.qualification && <p className="text-xs text-red-500">{errors.qualification}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Years of Experience *</label>
                  <input
                    type="number"
                    name="yearsOfExperience"
                    required
                    min="0"
                    value={formData.yearsOfExperience}
                    onChange={handleChange}
                    placeholder="Enter years"
                    className={`w-full px-3 py-3 border ${
                      errors.yearsOfExperience ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.yearsOfExperience && <p className="text-xs text-red-500">{errors.yearsOfExperience}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Medical License Number *</label>
                  <input
                    type="text"
                    name="medicalLicense"
                    required
                    value={formData.medicalLicense}
                    onChange={handleChange}
                    placeholder="Enter license number"
                    className={`w-full px-3 py-3 border ${
                      errors.medicalLicense ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.medicalLicense && <p className="text-xs text-red-500">{errors.medicalLicense}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Upload Certificate</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange(e, 'certificate')}
                      className="hidden"
                      id="certificate"
                    />
                    <label
                      htmlFor="certificate"
                      className="flex items-center justify-between w-full px-3 py-3 border border-[#e5e7eb] rounded-lg cursor-pointer hover:bg-[#f9fafb] transition-colors"
                    >
                      <span className="text-[#717182] text-sm truncate">
                        {formData.certificate ? formData.certificate.name : 'Choose file'}
                      </span>
                      <Upload className="w-4 h-4 text-[#717182] flex-shrink-0 ml-2" />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Clinic & Practice Info */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                3
              </div>
              <h3 className="text-[#101828]">Clinic & Practice Info</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Clinic / Branch *</label>
                <div className="flex items-center gap-4">
                  {['Main Branch', 'Secondary Branch'].map((branch) => (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, clinicBranch: branch.toLowerCase() });
                        if (errors.clinicBranch) setErrors({ ...errors, clinicBranch: '' });
                      }}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        formData.clinicBranch === branch.toLowerCase() ? 'border-[#00bc7d] border-[6px]' : 'border-[#d1d5dc]'
                      }`} />
                      <span className="text-[#4a5565]">{branch}</span>
                    </button>
                  ))}
                </div>
                {errors.clinicBranch && <p className="text-xs text-red-500">{errors.clinicBranch}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Consultation Type *</label>
                <div className="flex items-center gap-4">
                  {['Offline', 'Online', 'Both'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        handleCheckboxChange('consultationType', type.toLowerCase());
                      }}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        formData.consultationType.includes(type.toLowerCase())
                          ? 'border-[#00bc7d] bg-[#00bc7d]'
                          : 'border-[#d1d5dc]'
                      }`}>
                        {formData.consultationType.includes(type.toLowerCase()) && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-[#4a5565]">{type}</span>
                    </button>
                  ))}
                </div>
                {errors.consultationType && <p className="text-xs text-red-500">{errors.consultationType}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Consultation Fee (₹)</label>
                  <input
                    type="number"
                    name="consultationFee"
                    min="0"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Follow-up Fee (₹)</label>
                  <input
                    type="number"
                    name="followUpFee"
                    min="0"
                    value={formData.followUpFee}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Video Consultation Fee (₹)</label>
                  <input
                    type="number"
                    name="videoConsultationFee"
                    min="0"
                    value={formData.videoConsultationFee}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Availability & Timings */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                4
              </div>
              <h3 className="text-[#101828]">Availability & Timings</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Available Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleCheckboxChange('availableDays', day.toLowerCase())}
                      className={`px-4 py-2 border rounded-lg cursor-pointer transition-all text-sm ${
                        formData.availableDays.includes(day.toLowerCase())
                          ? 'bg-[#00bc7d] text-white border-[#00bc7d]'
                          : 'bg-white text-[#4a5565] border-[#e5e7eb] hover:border-[#00bc7d]'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Morning Timing</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="time"
                      name="morningTimingFrom"
                      value={formData.morningTimingFrom}
                      onChange={handleChange}
                      className="flex-1 px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                    <span className="text-[#4a5565] text-sm">to</span>
                    <input
                      type="time"
                      name="morningTimingTo"
                      value={formData.morningTimingTo}
                      onChange={handleChange}
                      className="flex-1 px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Evening Timing</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="time"
                      name="eveningTimingFrom"
                      value={formData.eveningTimingFrom}
                      onChange={handleChange}
                      className="flex-1 px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                    <span className="text-[#4a5565] text-sm">to</span>
                    <input
                      type="time"
                      name="eveningTimingTo"
                      value={formData.eveningTimingTo}
                      onChange={handleChange}
                      className="flex-1 px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Break Time (Optional)</label>
                <div className="flex gap-2 items-center max-w-md">
                  <input
                    type="time"
                    name="breakTimeFrom"
                    value={formData.breakTimeFrom}
                    onChange={handleChange}
                    className="flex-1 px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                  <span className="text-[#4a5565] text-sm">to</span>
                  <input
                    type="time"
                    name="breakTimeTo"
                    value={formData.breakTimeTo}
                    onChange={handleChange}
                    className="flex-1 px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>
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
                    required
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter username"
                    className={`w-full px-3 py-3 border ${
                      errors.username ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.username && <p className="text-xs text-red-500">{errors.username}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Account Status</label>
                  <div className="flex items-center gap-4 pt-2">
                    {['Active', 'Inactive'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setFormData({ ...formData, accountStatus: status.toLowerCase() })}
                        className="flex items-center gap-2"
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          formData.accountStatus === status.toLowerCase() ? 'border-[#00bc7d] border-[6px]' : 'border-[#d1d5dc]'
                        }`} />
                        <span className="text-[#4a5565]">{status}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Password *</label>
                  <input
                    type="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    minLength={6}
                    className={`w-full px-3 py-3 border ${
                      errors.password ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
                  <p className="text-xs text-[#6b7280]">Password must be at least 6 characters</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Confirm Password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    minLength={6}
                    className={`w-full px-3 py-3 border ${
                      errors.confirmPassword ? 'border-red-500' : 'border-[#e5e7eb]'
                    } rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none`}
                  />
                  {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Section 6: Additional Information */}
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#00bc7d] rounded-full flex items-center justify-center text-white font-semibold">
                6
              </div>
              <h3 className="text-[#101828]">Additional Information (Optional)</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Languages Known</label>
                  <input
                    type="text"
                    name="languagesKnown"
                    value={formData.languagesKnown}
                    onChange={handleChange}
                    placeholder="e.g., English, Hindi, Tamil"
                    className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-[#101828] block">Digital Signature Upload</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'digitalSignature')}
                      className="hidden"
                      id="digitalSignature"
                    />
                    <label
                      htmlFor="digitalSignature"
                      className="flex items-center justify-between w-full px-3 py-3 border border-[#e5e7eb] rounded-lg cursor-pointer hover:bg-[#f9fafb] transition-colors"
                    >
                      <span className="text-[#717182] text-sm truncate">
                        {formData.digitalSignature ? formData.digitalSignature.name : 'Choose file'}
                      </span>
                      <Upload className="w-4 h-4 text-[#717182] flex-shrink-0 ml-2" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-[#101828] block">Doctor Bio / About</label>
                <textarea
                  name="doctorBio"
                  value={formData.doctorBio}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Brief description about the doctor's expertise and experience..."
                  className="w-full px-3 py-3 border border-[#e5e7eb] rounded-lg text-sm text-[#101828] placeholder-[#717182] focus:ring-2 focus:ring-[#E0773B] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={onComplete}
              className="w-full sm:w-auto px-8 py-3 border border-[#e5e7eb] text-[#101828] rounded-lg hover:bg-[#f9fafb] transition-colors text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 bg-[#E0773B] hover:bg-[#c96632] text-white rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Register Doctor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}