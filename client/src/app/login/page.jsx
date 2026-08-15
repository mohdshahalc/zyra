"use client";
import React, { useState, Suspense } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Form, Input, message, ConfigProvider } from 'antd';
import { Mail, Lock, User, ArrowRight, AlertCircle } from 'lucide-react';
import authService from '@/services/authService';

const antdTheme = {
  token: {
    colorPrimary: '#000000',
    colorPrimaryHover: '#262626',
    colorPrimaryActive: '#000000',
    borderRadius: 12,
    fontFamily: '"Inter", sans-serif',
  },
  components: {
    Input: {
      activeBorderColor: '#000000',
      hoverBorderColor: '#555555',
      paddingBlock: 10,
    }
  }
};

const LoginContent = () => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  const [errorMessage, setErrorMessage] = useState(null);
  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams?.get('redirect') || '/';

  const onLoginFinish = async (values) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const res = await authService.login({
        email: values.email.trim().toLowerCase(),
        password: values.password
      });

      if (res?.success && res.token) {
        localStorage.setItem('user', JSON.stringify(res.user));
        
        // Role-Based Token Separation & Redirection
        if (res.user?.role === 'admin') {
          localStorage.setItem('adminToken', res.token);
          localStorage.setItem('adminKey', res.token);
          localStorage.removeItem('userToken');
          window.dispatchEvent(new Event('authChange'));
          message.success('Administrator authenticated.');
          router.push('/admin');
        } else {
          localStorage.setItem('userToken', res.token);
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminKey');
          window.dispatchEvent(new Event('authChange'));
          message.success(`Welcome back, ${res.user?.name || 'Customer'}!`);
          router.push(redirect === '/admin' ? '/' : redirect);
        }
      } else {
        const errorText = res?.message || 'Incorrect email or password.';
        setErrorMessage(errorText);
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorText = err.response?.data?.message || 'Login failed. Please check your credentials.';
      const errorField = err.response?.data?.field;

      setErrorMessage(errorText);

      if (errorField === 'email') {
        loginForm.setFields([{ name: 'email', errors: [errorText] }]);
      } else if (errorField === 'password') {
        loginForm.setFields([{ name: 'password', errors: [errorText] }]);
      }
    } finally {
      setLoading(false);
    }
  };

  const onRegisterFinish = async (values) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const res = await authService.register({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password
      });
      if (res?.success && res.token) {
        localStorage.setItem('userToken', res.token);
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminKey');
        localStorage.setItem('user', JSON.stringify(res.user));
        window.dispatchEvent(new Event('authChange'));
        message.success(`Welcome to ZYRA, ${res.user?.name}!`);
        router.push(redirect === '/admin' ? '/' : redirect);
      } else {
        setErrorMessage(res?.message || 'Registration failed.');
      }
    } catch (err) {
      console.error('Register error:', err);
      setErrorMessage(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConfigProvider theme={antdTheme}>
      <div className="min-h-screen bg-[#F8F7F4] flex flex-col justify-between pt-24 sm:pt-28 font-sans">
        <Navbar />

        <main className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 flex-1 flex items-center justify-center">
          <div className="w-full bg-white rounded-3xl border border-gray-100 shadow-[0_8px_40px_rgba(0,0,0,0.03)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            
            {/* Left Side: Brand New ZYRA Editorial Image (No old text) */}
            <div className="md:col-span-5 relative bg-[#1A1A1A] min-h-[200px] md:min-h-[460px] overflow-hidden">
              <img
                src="/Images/c2.jpg"
                alt="ZYRA Modern Luxury"
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.src = '/Images/hero-luxury.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Clean ZYRA Watermark */}
              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <span className="text-2xl font-serif font-bold tracking-[0.25em] block">
                  ZYRA
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#E0D8C8] block font-light mt-0.5">
                  Atelier
                </span>
              </div>
            </div>

            {/* Right Side: Clean & Simple Form */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center bg-white">
              
              {/* Header & Tabs Switcher */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <h1 className="text-2xl font-serif font-bold text-black tracking-tight">
                  {activeTab === 'login' ? 'Sign In' : 'Create Account'}
                </h1>

                <div className="inline-flex p-1 bg-[#F5F1E9] rounded-full border border-[#E8E2D6]">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('login');
                      setErrorMessage(null);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === 'login'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('register');
                      setErrorMessage(null);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === 'register'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Register
                  </button>
                </div>
              </div>

              {/* Single Clean Error Notice */}
              {errorMessage && (
                <div className="mb-4 p-3 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-red-600 text-xs">
                  <AlertCircle size={15} className="shrink-0 text-red-500" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {activeTab === 'login' ? (
                /* Simple Login Form */
                <Form
                  form={loginForm}
                  layout="vertical"
                  onFinish={onLoginFinish}
                  onValuesChange={() => {
                    if (errorMessage) setErrorMessage(null);
                  }}
                  requiredMark={false}
                >
                  <Form.Item
                    label={<span className="text-xs font-semibold text-gray-700">Email</span>}
                    name="email"
                    rules={[{ required: true, message: 'Please enter your email' }]}
                    className="mb-3"
                  >
                    <Input 
                      prefix={<Mail size={14} className="text-gray-400 mr-2" />} 
                      placeholder="your.email@example.com" 
                      className="rounded-xl text-xs bg-gray-50/60 focus:bg-white"
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span className="text-xs font-semibold text-gray-700">Password</span>}
                    name="password"
                    rules={[{ required: true, message: 'Please enter your password' }]}
                    className="mb-6"
                  >
                    <Input.Password 
                      prefix={<Lock size={14} className="text-gray-400 mr-2" />} 
                      placeholder="Enter password" 
                      className="rounded-xl text-xs bg-gray-50/60 focus:bg-white"
                    />
                  </Form.Item>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black hover:bg-[#262626] active:bg-black text-white h-11 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                    <ArrowRight size={13} />
                  </button>
                </Form>
              ) : (
                /* Simple Register Form */
                <Form
                  form={registerForm}
                  layout="vertical"
                  onFinish={onRegisterFinish}
                  onValuesChange={() => {
                    if (errorMessage) setErrorMessage(null);
                  }}
                  requiredMark={false}
                >
                  <Form.Item
                    label={<span className="text-xs font-semibold text-gray-700">Full Name</span>}
                    name="name"
                    rules={[{ required: true, message: 'Please enter your name' }]}
                    className="mb-2.5"
                  >
                    <Input 
                      prefix={<User size={14} className="text-gray-400 mr-2" />} 
                      placeholder="Your Name" 
                      className="rounded-xl text-xs bg-gray-50/60 focus:bg-white"
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span className="text-xs font-semibold text-gray-700">Email</span>}
                    name="email"
                    rules={[
                      { required: true, message: 'Please enter your email' },
                      { type: 'email', message: 'Please enter a valid email' }
                    ]}
                    className="mb-2.5"
                  >
                    <Input 
                      prefix={<Mail size={14} className="text-gray-400 mr-2" />} 
                      placeholder="your.email@example.com" 
                      className="rounded-xl text-xs bg-gray-50/60 focus:bg-white"
                    />
                  </Form.Item>

                  <Form.Item
                    label={<span className="text-xs font-semibold text-gray-700">Password</span>}
                    name="password"
                    rules={[
                      { required: true, message: 'Please create a password' },
                      { min: 6, message: 'Minimum 6 characters' }
                    ]}
                    className="mb-5"
                  >
                    <Input.Password 
                      prefix={<Lock size={14} className="text-gray-400 mr-2" />} 
                      placeholder="Min 6 characters" 
                      className="rounded-xl text-xs bg-gray-50/60 focus:bg-white"
                    />
                  </Form.Item>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black hover:bg-[#262626] active:bg-black text-white h-11 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                  >
                    <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                    <ArrowRight size={13} />
                  </button>
                </Form>
              )}

            </div>
          </div>
        </main>

        <Footer />
      </div>
    </ConfigProvider>
  );
};

const LoginPage = () => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8F7F4]" />}>
      <LoginContent />
    </Suspense>
  );
};

export default LoginPage;
