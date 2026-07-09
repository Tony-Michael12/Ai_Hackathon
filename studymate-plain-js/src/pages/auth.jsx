import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Loader2 } from 'lucide-react';
import logo from '../assets/logo.png';
import { useAuth } from '../lib/store.js';

export function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await login();
    setLocation('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo-wrap">
          <div className="auth-logo-bg">
            <img src={logo} alt="StudyMate" />
          </div>
        </div>

        <div className="card">
          <div className="auth-card-header">
            <div className="auth-card-title">Welcome back</div>
            <div className="auth-card-description">Your AI study companion is ready.</div>
          </div>
          <div className="card-content">
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-field">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="alex@example.com" required defaultValue="alex@example.com" />
              </div>
              <div className="form-field">
                <div className="forgot-pw-row">
                  <label className="form-label">Password</label>
                  <Link href="/forgot-password">
                    <span className="auth-link" style={{fontSize:'0.875rem'}}>Forgot password?</span>
                  </Link>
                </div>
                <input className="form-input" type="password" placeholder="••••••••" required defaultValue="password" />
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-tall" disabled={isLoading} style={{marginTop:'0.5rem'}}>
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Sign In'}
              </button>
            </form>
          </div>
          <div className="auth-footer">
            <p>New to StudyMate?{' '}
              <Link href="/register"><span className="auth-link">Create an account</span></Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await login();
    setLocation('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo-wrap">
          <div className="auth-logo-bg">
            <img src={logo} alt="StudyMate" />
          </div>
        </div>

        <div className="card">
          <div className="auth-card-header">
            <div className="auth-card-title">Create an account</div>
            <div className="auth-card-description">Join StudyMate and start learning smarter.</div>
          </div>
          <div className="card-content">
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-field">
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" placeholder="Alex Student" required />
              </div>
              <div className="form-field">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="alex@example.com" required />
              </div>
              <div className="form-field">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" placeholder="••••••••" required />
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-tall" disabled={isLoading} style={{marginTop:'0.5rem'}}>
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Sign Up'}
              </button>
            </form>
          </div>
          <div className="auth-footer">
            <p>Already have an account?{' '}
              <Link href="/login"><span className="auth-link">Sign in</span></Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ForgotPassword() {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo-wrap">
          <div className="auth-logo-bg">
            <img src={logo} alt="StudyMate" />
          </div>
        </div>

        <div className="card">
          <div className="auth-card-header">
            <div className="auth-card-title">Reset Password</div>
            <div className="auth-card-description">
              {isSent ? 'Check your email for a reset link.' : 'Enter your email to receive a reset link.'}
            </div>
          </div>
          <div className="card-content">
            {!isSent ? (
              <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-field">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="alex@example.com" required />
                </div>
                <button type="submit" className="btn btn-primary btn-full btn-tall">Send Link</button>
              </form>
            ) : (
              <Link href="/login">
                <button className="btn btn-outline btn-full btn-tall">Return to login</button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
