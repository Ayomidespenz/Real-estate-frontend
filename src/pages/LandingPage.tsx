import { useState } from 'react'
import { Home, Search, Users, Shield, TrendingUp, CheckCircle, Star, ArrowRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import PropertyCard from '../components/tenant/PropertyCard'
import AuthModal from '../components/AuthModal'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [userType, setUserType] = useState<'tenant' | 'landlord' | 'agent'>('tenant')

  const openAuthModal = (mode: 'login' | 'register', type?: 'tenant' | 'landlord' | 'agent') => {
    setAuthMode(mode)
    if (type) setUserType(type)
    setAuthModalOpen(true)
  }

  const toggleAuthMode = () => {
    setAuthMode(authMode === 'login' ? 'register' : 'login')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold text-gray-900">RealEstate<span className="text-green-500">Hub</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Home</a>
              <a href="#features" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Features</a>
              <a href="#properties" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Properties</a>
              <a href="#testimonials" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Testimonials</a>
              <a href="#contact" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Contact</a>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => openAuthModal('login')}
                className="px-6 py-2.5 text-green-600 hover:text-green-700 font-medium transition-colors"
              >
                Sign In
              </button>
              <Link to="/dashboard">
                <button className="px-6 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4">
                <a href="#home" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Home</a>
                <a href="#features" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Features</a>
                <a href="#properties" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Properties</a>
                <a href="#testimonials" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Testimonials</a>
                <a href="#contact" className="text-gray-700 hover:text-green-500 transition-colors font-medium">Contact</a>
                <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                  <button className="px-4 py-2 text-green-600 hover:text-green-700 font-medium transition-colors text-left">
                    Sign In
                  </button>
                  <Link to="/dashboard">
                    <button className="px-6 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                      Get Started
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen min-h-[600px] flex items-center">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 z-10"></div>
        
        {/* Background Image (placeholder - you can replace with actual image) */}
        <div className="absolute inset-0 bg-cover bg-center" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")'
        }}>
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center text-white">
            {/* Price Tag */}
            <div className="mb-6">
              <span className="inline-block px-6 py-2 bg-green-500 text-white text-2xl md:text-3xl font-bold rounded-lg">
                $1,570,000
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Beautiful House In Australia
            </h1>

            {/* Location */}
            <div className="flex items-center justify-center space-x-2 mb-8">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-lg md:text-xl">156/10 Sapling Street, Harrison, ACT 2914</span>
            </div>

            {/* Property Details */}
            <div className="flex items-center justify-center space-x-8 mb-12">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span className="text-lg font-semibold">2911 Sq Ft</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="text-lg font-semibold">2 Bedrooms</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-lg font-semibold">2 Bathrooms</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link to="/dashboard">
              <button className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white text-lg font-semibold rounded-lg transition-all transform hover:scale-105 shadow-xl">
                Learn More
              </button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section id="properties" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-lg text-gray-600">Discover our handpicked selection of premium properties</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500',
                price: '$1,570,000',
                title: 'Modern Villa in California',
                location: 'Los Angeles, CA',
                beds: 4,
                baths: 3,
                sqft: 3200
              },
              {
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500',
                price: '$890,000',
                title: 'Luxury Apartment',
                location: 'New York, NY',
                beds: 2,
                baths: 2,
                sqft: 1800
              },
              {
                image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500',
                price: '$2,100,000',
                title: 'Beachfront Property',
                location: 'Miami, FL',
                beds: 5,
                baths: 4,
                sqft: 4500
              },
            ].map((property, index) => (
              <PropertyCard
                key={index}
                title={property.title}
                location={property.location}
                price={parseInt(property.price.replace(/[$,]/g, ''))}
                beds={property.beds}
                baths={property.baths}
                sqft={property.sqft}
                type="sale"
                featured={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Join As Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Join As</h2>
            <p className="text-lg text-gray-600">Choose your role and get started today</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tenant Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200 hover:border-green-400 transition-all hover:shadow-xl group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tenant</h3>
              <p className="text-gray-600 mb-6">
                Find your perfect home, manage rent payments, submit maintenance requests, and communicate with your landlord.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Browse verified properties</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Online rent payment</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Maintenance tracking</span>
                </li>
              </ul>
              <button 
                onClick={() => openAuthModal('register', 'tenant')}
                className="w-full px-6 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Register as Tenant</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Landlord Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-400 hover:border-green-500 transition-all shadow-xl transform md:scale-105 group">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Popular
                </span>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Landlord</h3>
              <p className="text-gray-600 mb-6">
                List your properties, manage tenants, collect rent online, and handle maintenance requests efficiently.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>List unlimited properties</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Tenant management</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Automated rent collection</span>
                </li>
              </ul>
              <button 
                onClick={() => openAuthModal('register', 'landlord')}
                className="w-full px-6 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Register as Landlord</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Agent Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200 hover:border-green-400 transition-all hover:shadow-xl group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Agent</h3>
              <p className="text-gray-600 mb-6">
                Grow your real estate business, connect with clients, manage multiple properties, and close more deals.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Client management tools</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Commission tracking</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Marketing tools</span>
                </li>
              </ul>
              <button 
                onClick={() => openAuthModal('register', 'agent')}
                className="w-full px-6 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Register as Agent</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section id="properties" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-lg text-gray-600">Discover your next home from our curated selection</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PropertyCard
              title="Modern Downtown Apartment"
              location="San Francisco, CA"
              price={2500}
              beds={2}
              baths={2}
              sqft={1200}
              type="rent"
              featured={true}
            />
            <PropertyCard
              title="Luxury Penthouse Suite"
              location="New York, NY"
              price={5500}
              beds={3}
              baths={3}
              sqft={2400}
              type="rent"
              featured={true}
            />
            <PropertyCard
              title="Cozy Studio Loft"
              location="Austin, TX"
              price={1800}
              beds={1}
              baths={1}
              sqft={650}
              type="rent"
            />
            <PropertyCard
              title="Family Home with Garden"
              location="Seattle, WA"
              price={3200}
              beds={4}
              baths={3}
              sqft={2200}
              type="rent"
            />
            <PropertyCard
              title="Beachfront Condo"
              location="Miami, FL"
              price={4200}
              beds={2}
              baths={2}
              sqft={1500}
              type="rent"
              featured={true}
            />
            <PropertyCard
              title="Urban Townhouse"
              location="Chicago, IL"
              price={2800}
              beds={3}
              baths={2}
              sqft={1800}
              type="rent"
            />
          </div>

          <div className="text-center mt-12">
            <Link to="/properties">
              <button className="px-8 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                View All Properties
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-lg text-gray-600">Everything you need to manage your real estate journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Verified</h3>
              <p className="text-gray-600">All properties and users are verified for your safety and peace of mind.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Easy Search</h3>
              <p className="text-gray-600">Find your perfect property with our advanced search and filter options.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Support</h3>
              <p className="text-gray-600">24/7 customer support to help you with any questions or concerns.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Best Prices</h3>
              <p className="text-gray-600">Competitive pricing and transparent fees with no hidden charges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-lg text-gray-600">Real stories from real people</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Tenant', rating: 5, text: 'Found my dream apartment in just 2 days! The platform is so easy to use and the landlord communication is seamless.' },
              { name: 'Michael Chen', role: 'Landlord', rating: 5, text: 'Managing my properties has never been easier. Rent collection is automated and maintenance requests are handled efficiently.' },
              { name: 'Emily Rodriguez', role: 'Agent', rating: 5, text: 'This platform has helped me close 3x more deals. The tools and features are exactly what real estate professionals need.' },
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-green-400 to-emerald-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-green-50 mb-8">Join thousands of satisfied users today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <button className="px-8 py-4 bg-white text-green-600 rounded-lg font-semibold hover:shadow-xl transition-all text-lg">
                Sign Up Now
              </button>
            </Link>
            <Link to="/dashboard">
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-all text-lg">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">RealEstateHub</span>
              </div>
              <p className="text-gray-400">Your trusted partner in real estate management.</p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-green-400 transition-colors">Home</a></li>
                <li><a href="#features" className="hover:text-green-400 transition-colors">Features</a></li>
                <li><a href="#properties" className="hover:text-green-400 transition-colors">Properties</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-green-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@realestatehub.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Main St, City, State</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 RealEstateHub. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        userType={userType}
        onToggleMode={toggleAuthMode}
      />
    </div>
  )
}
