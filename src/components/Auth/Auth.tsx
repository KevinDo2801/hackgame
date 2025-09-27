import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import styles from './Auth.module.css'

interface FormData {
  email: string
  password: string
  confirmPassword: string
  fullName: string
  rememberMe: boolean
  agreeTerms: boolean
}

interface FormErrors {
  email?: string
  password?: string
  confirmPassword?: string
  fullName?: string
  general?: string
}

const Auth: React.FC = () => {
  const { signIn, signUp, resetPassword } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login')
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    rememberMe: false,
    agreeTerms: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Clear errors when switching tabs
  useEffect(() => {
    setErrors({})
    setMessage(null)
  }, [activeTab])

  // Clear errors when input changes
  const handleInputChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    }))
    
    // Clear specific field error
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }))
    }
  }

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const validatePassword = (password: string): boolean => {
    return password.length >= 6
  }

  const getPasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
    if (password.length < 6) return 'weak'
    if (password.length < 10) return 'medium'
    return 'strong'
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (activeTab === 'signup') {
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'Full name is required'
      } else if (formData.fullName.trim().length < 2) {
        newErrors.fullName = 'Name must be at least 2 characters'
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password'
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }

      if (!formData.agreeTerms) {
        newErrors.general = 'Please agree to the Terms of Service and Privacy Policy'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setMessage(null)

    try {
      const { error } = await signIn(formData.email, formData.password)
      
      if (error) {
        setMessage({ type: 'error', text: error.message })
      } else {
        setMessage({ type: 'success', text: 'Login successful!' })
        // Navigate to home page after successful login
        setTimeout(() => {
          navigate('/home')
        }, 1000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An unexpected error occurred' })
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setMessage(null)

    try {
      const { error } = await signUp(formData.email, formData.password, formData.fullName)
      
      if (error) {
        setMessage({ type: 'error', text: error.message })
      } else {
        setMessage({ 
          type: 'success', 
          text: 'Account created successfully! Please check your email to verify your account.' 
        })
        // Switch to login tab after successful signup
        setTimeout(() => {
          setActiveTab('login')
          setFormData(prev => ({
            ...prev,
            password: '',
            confirmPassword: '',
            fullName: '',
            agreeTerms: false,
          }))
        }, 2000)
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An unexpected error occurred' })
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setMessage({ type: 'error', text: 'Please enter your email address first' })
      return
    }

    if (!validateEmail(formData.email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' })
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      const { error } = await resetPassword(formData.email)
      
      if (error) {
        setMessage({ type: 'error', text: error.message })
      } else {
        setMessage({ 
          type: 'success', 
          text: 'Password reset email sent! Please check your inbox.' 
        })
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An unexpected error occurred' })
    } finally {
      setLoading(false)
    }
  }


  const passwordStrength = getPasswordStrength(formData.password)

  return (
    <div className={styles.authContainer}>
      <div className={`${styles.authCard} ${styles.fadeInUp}`}>
        {/* Logo Section */}
        <div className={styles.authLogo}>
          <div className={styles.logoIcon}>📚</div>
          <span className={styles.logoText}>StudyPartner</span>
        </div>

        {/* Tab Navigation */}
        <div className={styles.authTabs}>
          <button
            className={`${styles.authTab} ${activeTab === 'login' ? styles.active : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            className={`${styles.authTab} ${activeTab === 'signup' ? styles.active : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>

        {/* Message Display */}
        {message && (
          <div className={message.type === 'success' ? styles.successMessage : styles.errorMessage}>
            {message.text}
          </div>
        )}

        {/* Login Form */}
        <form
          className={`${styles.authForm} ${activeTab === 'login' ? '' : styles.hidden}`}
          onSubmit={handleLogin}
        >
          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="loginEmail">Email</label>
            <input
              type="email"
              className={`${styles.formInput} ${errors.email ? styles.error : ''}`}
              id="loginEmail"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange('email')}
              required
            />
            {errors.email && <div className={styles.errorMessage}>{errors.email}</div>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="loginPassword">Password</label>
            <input
              type="password"
              className={`${styles.formInput} ${errors.password ? styles.error : ''}`}
              id="loginPassword"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange('password')}
              required
            />
            {errors.password && <div className={styles.errorMessage}>{errors.password}</div>}
          </div>

          <div className={styles.checkboxGroup}>
            <div className={styles.checkboxWrapper}>
              <input
                type="checkbox"
                className={styles.checkboxInput}
                id="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange('rememberMe')}
              />
              <label className={styles.checkboxLabel} htmlFor="rememberMe">Remember me</label>
            </div>
            <button
              type="button"
              className={styles.forgotLink}
              onClick={handleForgotPassword}
              disabled={loading}
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className={`${styles.btn} ${styles.btnPrimary}`}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className={styles.spinner}></div>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        {/* Signup Form */}
        <form
          className={`${styles.authForm} ${activeTab === 'signup' ? '' : styles.hidden}`}
          onSubmit={handleSignup}
        >
          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="signupName">Full Name</label>
            <input
              type="text"
              className={`${styles.formInput} ${errors.fullName ? styles.error : ''}`}
              id="signupName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleInputChange('fullName')}
              required
            />
            {errors.fullName && <div className={styles.errorMessage}>{errors.fullName}</div>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="signupEmail">Email</label>
            <input
              type="email"
              className={`${styles.formInput} ${errors.email ? styles.error : ''}`}
              id="signupEmail"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange('email')}
              required
            />
            {errors.email && <div className={styles.errorMessage}>{errors.email}</div>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="signupPassword">Password</label>
            <input
              type="password"
              className={`${styles.formInput} ${errors.password ? styles.error : ''}`}
              id="signupPassword"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleInputChange('password')}
              required
            />
            {formData.password && (
              <div className={styles.passwordStrength}>
                <div className={`${styles.passwordStrengthBar} ${styles[passwordStrength]}`}></div>
              </div>
            )}
            {errors.password && <div className={styles.errorMessage}>{errors.password}</div>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel} htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              className={`${styles.formInput} ${errors.confirmPassword ? styles.error : ''}`}
              id="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleInputChange('confirmPassword')}
              required
            />
            {errors.confirmPassword && <div className={styles.errorMessage}>{errors.confirmPassword}</div>}
          </div>

          <div className={styles.termsGroup}>
            <div className={styles.termsCheckbox}>
              <input
                type="checkbox"
                className={styles.checkboxInput}
                id="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleInputChange('agreeTerms')}
                required
              />
              <label className={styles.termsLabel} htmlFor="agreeTerms">
                I agree to the <button type="button" className={styles.forgotLink} onClick={(e) => e.preventDefault()}>Terms of Service</button> and{' '}
                <button type="button" className={styles.forgotLink} onClick={(e) => e.preventDefault()}>Privacy Policy</button>
              </label>
            </div>
          </div>

          {errors.general && <div className={styles.errorMessage}>{errors.general}</div>}

          <button
            type="submit"
            className={`${styles.btn} ${styles.btnPrimary}`}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className={styles.spinner}></div>
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>


        {/* Auth Switch */}
        <div className={styles.authSwitch}>
          {activeTab === 'login' ? (
            <>
              Don't have an account?{' '}
              <button type="button" className={styles.forgotLink} onClick={() => setActiveTab('signup')}>
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" className={styles.forgotLink} onClick={() => setActiveTab('login')}>
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Auth
