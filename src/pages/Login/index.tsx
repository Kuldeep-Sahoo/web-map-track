import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, Shield, Gauge, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation } from '../../redux/feature/auth/login.api';
import { setCredentials, selectCurrentToken } from '../../redux/feature/auth/authSlice';
import { toast } from 'sonner';
import ContainerImg from '../../assets/Container.jpg';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(selectCurrentToken);
  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    if (token) {
      navigate('/dashboard', { replace: true });
    }
  }, [token, navigate]);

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
    <div className="bg-background-medisoft font-body text-on-background min-h-screen flex flex-col">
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
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-surface">
            <div className="w-full max-w-md space-y-12">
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
              <form className="space-y-6" onSubmit={handleSubmit}>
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
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary-medisoft/10 outline-none transition-all text-on-surface placeholder:text-outline/50 shadow-sm"
                      id="email"
                      name="email"
                      placeholder="doctor.name@medisoft.com"
                      required
                      type="email"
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
                      placeholder="••••••••••••"
                      required
                      type={showPassword ? 'text' : 'password'}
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
