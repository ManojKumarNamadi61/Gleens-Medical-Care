import { useState } from 'react';
import { Eye, EyeOff, User, Lock } from 'lucide-react';
import imgRectangle2 from "figma:asset/4dddebe81e2bc2829cfcb77eaf7114c9eabe198c.png";
import { toast } from 'sonner';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Demo credentials validation
    if (email === 'admin@health.com' && password === 'admin123') {
      toast.success('Login successful! Welcome to Horcrux Health');
      onLogin();
    } else {
      toast.error('Invalid credentials. Use: admin@health.com / admin123');
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden">
      {/* Left Side - Image Section */}
      <div className="fixed left-0 top-0 w-full lg:w-1/2 h-screen hidden lg:block">
        <img 
          alt="Doctor Illustration" 
          className="absolute inset-0 w-full h-full object-cover" 
          src={imgRectangle2} 
        />
      </div>

      {/* Right Side - Form Section */}
      <div className="relative lg:ml-[50%] w-full lg:w-1/2 min-h-screen bg-[#faf6ed] flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-[600px]">
          {/* Demo Credentials Notice */}
          <div className="mb-4 p-3 bg-[#fff7ed] border border-[#E0773B] rounded-lg">
            <p className="text-xs text-[#001200] mb-1 font-medium">🔑 Demo Credentials:</p>
            <p className="text-xs text-[#4a5565]">
              <strong>Email:</strong> admin@health.com<br />
              <strong>Password:</strong> admin123
            </p>
          </div>

          {/* Form Container */}
          <div className="bg-white rounded-[20px] border border-[#e7e8eb] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)] w-full">
            <div className="p-6 sm:p-8 md:p-10">
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {/* Sign In Header */}
                <div className="flex flex-col gap-4">
                  <h1 className="text-4xl sm:text-5xl text-[#001200] font-bold leading-tight">
                    Sign In
                  </h1>
                  <p className="text-sm text-[#aaa] opacity-70">
                    Please enter below details to access the dashboard
                  </p>
                </div>

                {/* Input Fields */}
                <div className="flex flex-col gap-6">
                  {/* Email Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-[#001200]">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="bg-white h-9 rounded-md border border-[#e7e8eb] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)] flex items-center px-3 gap-2">
                        <User className="w-3.5 h-3.5 text-[#001200] opacity-75" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter Email Address"
                          required
                          className="flex-1 text-xs text-[#001200] placeholder-[#aaa] outline-none bg-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-[#001200]">
                      Password
                    </label>
                    <div className="relative">
                      <div className="bg-white h-9 rounded-md border border-[#e7e8eb] shadow-[0px_1px_1px_0px_rgba(0,0,0,0.05)] flex items-center px-3 gap-2">
                        <Lock className="w-3.5 h-3.5 text-[#001200] opacity-75" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="************"
                          required
                          className="flex-1 text-sm text-[#001200] placeholder-[#aaa] outline-none bg-transparent"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="flex-shrink-0"
                        >
                          {showPassword ? (
                            <Eye className="w-3.5 h-3.5 text-[#001200] opacity-75" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-[#001200] opacity-75" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <div className="relative w-4 h-4">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-4 h-4 border-2 border-[#e7e8eb] rounded peer-checked:bg-[#E1783D] peer-checked:border-[#E1783D] flex items-center justify-center">
                          {rememberMe && (
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                      </div>
                      <span className="text-sm text-[#001200]">Remember Me</span>
                    </label>
                    <button
                      type="button"
                      className="text-sm text-[#ef1e1e] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    className="bg-[#e1783d] hover:bg-[#c96632] h-[38px] rounded-md text-white text-sm font-medium transition-colors"
                  >
                    Login
                  </button>

                  {/* Divider */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-[#e7e8eb]"></div>
                    <span className="text-xs text-[#6c7688]">OR</span>
                    <div className="flex-1 h-px bg-[#e7e8eb]"></div>
                  </div>

                  {/* Social Buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      className="h-[38px] bg-white border border-[#e7e8eb] rounded-md hover:bg-[#f9fafb] transition-colors flex items-center justify-center"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="h-[38px] bg-white border border-[#e7e8eb] rounded-md hover:bg-[#f9fafb] transition-colors flex items-center justify-center"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="#030303">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                      </svg>
                    </button>
                  </div>

                  {/* Register Link */}
                  <div className="text-center">
                    <p className="text-sm">
                      <span className="text-[#001200]">Don't have an account yet? </span>
                      <button
                        type="button"
                        className="text-[#e1783d] hover:underline font-medium"
                      >
                        Register
                      </button>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-center text-sm text-[#0a1b39] mt-6">
            Copyright @2025 - Horcrux Health
          </p>
        </div>
      </div>
    </div>
  );
}