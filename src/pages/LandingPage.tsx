import { useState } from 'react'
import { Home, Shield, Bell, Wrench, CreditCard, Users, ArrowRight, Check } from 'lucide-react'

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)

  const features = [
    {
      icon: Home,
      title: 'Property Management',
      description: 'Access all your property details, documents, and information in one place.'
    },
    {
      icon: CreditCard,
      title: 'Easy Payments',
      description: 'Pay rent online securely with multiple payment options and auto-pay.'
    },
    {
      icon: Wrench,
      title: 'Maintenance Requests',
      description: 'Submit and track maintenance requests with real-time status updates.'
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Stay informed with timely alerts about payments, maintenance, and events.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is protected with enterprise-grade security and encryption.'
    },
    {
      icon: Users,
      title: 'Community Hub',
      description: 'Connect with neighbors and stay updated on community events.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">TenantHub</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-green-600 transition-colors">Features</a>
              <a href="#benefits" className="text-gray-600 hover:text-green-600 transition-colors">Benefits</a>
              <a href="#contact" className="text-gray-600 hover:text-green-600 transition-colors">Contact</a>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 text-green-600 hover:text-green-700 font-medium transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">