import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, Shield, Gauge, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation } from '../../redux/feature/auth/login.api';
import { setCredentials, selectCurrentToken } from '../../redux/feature/auth/authSlice';
import { toast } from 'sonner';
import ContainerImg from '../../assets/side-img.png';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailInputRef = React.useRef<HTMLInputElement>(null);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(selectCurrentToken);
  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    if (token) {
      navigate('/dashboard', { replace: true });
    }
  }, [token, navigate]);

  useEffect(() => {
    // Auto-focus email input when component mounts
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    try {
      const response = await login({ email, password }).unwrap();
      if (response.success) {
        dispatch(setCredentials({
          user: response.user,
          token: response.token,
        }));
        toast.success(`Welcome back, ${response.user.um_username}!`);
        navigate('/dashboard', { replace: true });
      } else {
        toast.error('Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMessage = err.data?.message || err.message || 'An error occurred during login';
      toast.error(errorMessage);
    }
  };

  return (
    <div className="bg-background-medisoft font-body text-on-background min-h-screen flex flex-col relative">
      {/* Corner decorative elements with floating animations */}
      <div className="absolute -top-6 -right-6 w-32 h-32 opacity-30 z-50 rounded-full" style={{ 
        backgroundColor: '#02a2ff',
        animation: 'float 3s ease-in-out infinite, zoom 4s ease-in-out infinite'
      }}></div>
      <div className="absolute -bottom-2 -right-6 w-20 h-20 opacity-40 z-50 rounded-full" style={{ 
        backgroundColor: '#009c8e',
        animation: 'float 3s ease-in-out infinite 1s, zoom 4s ease-in-out infinite 1s'
      }}></div>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        /* Autofill styling with fade effect */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        textarea:-webkit-autofill,
        textarea:-webkit-autofill:hover,
        textarea:-webkit-autofill:focus,
        select:-webkit-autofill,
        select:-webkit-autofill:hover,
        select:-webkit-autofill:focus {
          -webkit-text-fill-color: #1d1d1d;
          -webkit-box-shadow: 0 0 0px 1000px #f5f5f5 inset;
          transition: background-color 5000s ease-in-out 0s, color 5000s ease-in-out 0s;
        }
        
        input:-webkit-autofill::first-line {
          color: #1d1d1d;
        }
      `}</style>
      
      <main className="flex-grow flex items-center justify-center relative overflow-hidden">
        {/* Split Screen Layout */}
        <div className="flex w-full h-screen max-w-full mx-auto overflow-hidden">
          {/* Left Side: Visual Content */}
          <div className="hidden lg:flex lg:w-1/2 relative p-12 flex-col justify-end overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                className="w-full h-full object-cover"
                alt="Modern serene medical laboratory"
                src={ContainerImg}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-medisoft/80 to-transparent"></div>
            </div>
            <div className="relative z-10 space-y-4 max-w-md">
              <h2 className="font-headline text-5xl font-extrabold text-white leading-tight">
                Better care starts with better data.
              </h2>
              <p className="text-white/80 text-lg leading-relaxed">
                Experience the next generation of patient management with our intuitive, clinical-grade interface.
              </p>
              {/* Feature Chips */}
              <div className="flex flex-wrap gap-3 mt-8">
                <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                  <Shield size={16} className="text-primary-medisoft" />
                  <span className="text-primary-medisoft font-semibold text-xs uppercase tracking-wider">
                    HIPAA Compliant
                  </span>
                </div>
                <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                  <Gauge size={16} className="text-primary-medisoft" />
                  <span className="text-primary-medisoft font-semibold text-xs uppercase tracking-wider">
                    Real-time Metrics
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-surface relative">
            {/* Wave SVG - flowing towards left */}
            {/* <div className="absolute top-1/2 left-100 min-h-full w-full z-20 pointer-events-none overflow-hidden -rotate-90 -translate-y-1/2 -translate-x-1/2">
              <svg
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1440 320"
              >
                <defs>
                  <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0073ff" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#009c8e" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#009c8e" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#waveGradient)"
                  d="M0,288L20,245.3C40,203,80,117,120,74.7C160,32,200,32,240,42.7C280,53,320,75,360,122.7C400,171,440,245,480,240C520,235,560,149,600,106.7C640,64,680,64,720,74.7C760,85,800,107,840,117.3C880,128,920,128,960,117.3C1000,107,1040,85,1080,74.7C1120,64,1160,64,1200,101.3C1240,139,1280,213,1320,213.3C1360,213,1400,139,1420,101.3L1440,64L1440,0L1420,0C1400,0,1360,0,1320,0C1280,0,1240,0,1200,0C1160,0,1120,0,1080,0C1040,0,1000,0,960,0C920,0,880,0,840,0C800,0,760,0,720,0C680,0,640,0,600,0C560,0,520,0,480,0C440,0,400,0,360,0C320,0,280,0,240,0C200,0,160,0,120,0C80,0,40,0,20,0L0,0Z"
                ></path>
              </svg>
            </div>
             */}
            <div className="w-full max-w-md space-y-12 relative z-10">
              {/* Header Section */}
              <div className="space-y-3">
                <h1 className="font-headline text-4xl font-extrabold text-on-background tracking-tight">
                  Welcome back!
                </h1>
                <p className="text-on-surface-variant text-lg">
                  Sign in to access your medical dashboard
                </p>
              </div>

              {/* Form Section */}
              <form className="space-y-6" onSubmit={handleSubmit} autoComplete="on">
                <div className="space-y-2">
                  <label
                    className="text-sm font-semibold text-on-surface-variant block px-1"
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary-medisoft transition-colors">
                      <Mail size={20} />
                    </div>
                    <input
                      ref={emailInputRef}
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary-medisoft/10 outline-none transition-all text-on-surface placeholder:text-outline/50 shadow-sm"
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="doctor.name@medisoft.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label
                      className="text-sm font-semibold text-on-surface-variant block"
                      htmlFor="password"
                    >
                      Password
                    </label>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline group-focus-within:text-primary-medisoft transition-colors">
                      <Lock size={20} />
                    </div>
                    <input
                      className="w-full pl-12 pr-12 py-4 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary-medisoft/10 outline-none transition-all text-on-surface placeholder:text-outline/50 shadow-sm"
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      placeholder="••••••••••••"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                    />
                    <button
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-outline hover:text-primary-medisoft transition-colors"
                      type="button"
                      onClick={togglePasswordVisibility}
                      disabled={isLoading}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <button
                  className="w-full bg-signature-gradient text-white font-bold py-4 rounded-full shadow-lg shadow-primary-medisoft/20 hover:shadow-xl hover:shadow-primary-medisoft/30 transform active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
