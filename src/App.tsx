import { useState } from 'react'
import { Home, CreditCard, Wrench, Bell, FileText, MessageSquare, Settings, HelpCircle, Calendar, Menu } from 'lucide-react'
import PropertyOverview from './components/PropertyOverview'
import RentPayment from './components/RentPayment'
import MaintenanceRequests from './components/MaintenanceRequests'
import Notifications from './components/Notifications'
import LeaseAgreement from './components/LeaseAgreement'
import './App.css'

type TabType = 'overview' | 'rent' | 'maintenance' | 'notifications' | 'lease' | 'community' | 'feedback' | 'settings'

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Home, shortLabel: 'Home' },
    { id: 'rent', label: 'Rent & Payments', icon: CreditCard, shortLabel: 'Rent' },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench, shortLabel: 'Repairs' },
    { id: 'notifications', label: 'Notifications', icon: Bell, shortLabel: 'Alerts' },
    { id: 'lease', label: 'Lease Agreement', icon: FileText, shortLabel: 'Lease' },
    { id: 'community', label: 'Community', icon: Calendar, shortLabel: 'Events' },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare, shortLabel: 'Feedback' },
    { id: 'settings', label: 'Settings', icon: Settings, shortLabel: 'Settings' },
  ]

  // Main tabs for mobile bottom nav (most important features)
  const mobileMainTabs = tabs.filter(tab => 
    ['overview', 'rent', 'maintenance', 'notifications'].includes(tab.id)
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white border-b border-green-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 md:space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Home className="w-4 h-4 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg md:text-2xl font-bold text-green-900">Tenant Portal</h1>
                <p className="text-xs md:text-sm text-green-600 hidden sm:block">Welcome back, John Doe</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-green-50 rounded-lg transition-colors hidden md:block">
                <HelpCircle className="w-6 h-6 text-green-600" />
              </button>
              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover:bg-green-50 rounded-lg transition-colors md:hidden"
              >
                <Menu className="w-6 h-6 text-green-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-green-200 shadow-lg">
            <nav className="px-4 py-2 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as TabType)
                      setMobileMenuOpen(false)
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                        : 'text-green-700 hover:bg-green-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        {/* Desktop Navigation Tabs */}
        <div className="hidden md:block bg-white rounded-xl shadow-sm border border-green-200 mb-6 overflow-x-auto">
          <nav className="flex space-x-1 p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-md'
                      : 'text-green-700 hover:bg-green-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {activeTab === 'overview' && <PropertyOverview />}
          {activeTab === 'rent' && <RentPayment />}
          {activeTab === 'maintenance' && <MaintenanceRequests />}
          {activeTab === 'notifications' && <Notifications />}
          {activeTab === 'lease' && <LeaseAgreement />}
          {activeTab === 'community' && <CommunitySection />}
          {activeTab === 'feedback' && <FeedbackSection />}
          {activeTab === 'settings' && <SettingsSection />}
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-green-200 shadow-lg z-50">
        <div className="grid grid-cols-4 gap-1 px-2 py-2">
          {mobileMainTabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                    : 'text-gray-600 hover:bg-green-50'
                }`}
              >
                <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-white' : 'text-green-600'}`} />
                <span className="text-xs font-medium">{tab.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

// Placeholder components
function CommunitySection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
      <h2 className="text-xl font-bold text-green-900 mb-4">Community Events</h2>
      <div className="space-y-4">
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-green-900">Building BBQ Social</h3>
              <p className="text-sm text-green-600 mt-1">Saturday, Dec 7 at 2:00 PM</p>
              <p className="text-sm text-gray-600 mt-2">Join us for a community gathering on the rooftop terrace!</p>
            </div>
            <Calendar className="w-5 h-5 text-green-500" />
          </div>
        </div>
      </div>
    </div>
  )
}

function FeedbackSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
      <h2 className="text-xl font-bold text-green-900 mb-4">Share Your Feedback</h2>
      <textarea
        className="w-full p-4 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
        rows={6}
        placeholder="Tell us how we can improve your living experience..."
      />
      <button className="mt-4 px-6 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
        Submit Feedback
      </button>
    </div>
  )
}

function SettingsSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
      <h2 className="text-xl font-bold text-green-900 mb-6">Account Settings</h2>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-green-900 mb-2">Email</label>
          <input
            type="email"
            defaultValue="john.doe@example.com"
            className="w-full p-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-green-900 mb-2">Phone</label>
          <input
            type="tel"
            defaultValue="+1 (555) 123-4567"
            className="w-full p-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-green-900 mb-2">Notification Preferences</label>
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
              <span className="text-sm text-gray-700">Email notifications</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
              <span className="text-sm text-gray-700">SMS notifications</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
