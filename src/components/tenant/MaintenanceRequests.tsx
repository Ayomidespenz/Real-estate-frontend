import { useState } from 'react'
import { Wrench, Plus, Clock, CheckCircle, AlertCircle, Upload } from 'lucide-react'

export default function MaintenanceRequests() {
  const [showForm, setShowForm] = useState(false)

  const requests = [
    {
      id: 1,
      title: 'Leaking Kitchen Faucet',
      description: 'The kitchen faucet has been dripping constantly',
      status: 'In Progress',
      priority: 'Medium',
      date: 'Nov 28, 2024',
      assignedTo: 'Mike Thompson'
    },
    {
      id: 2,
      title: 'AC Not Cooling',
      description: 'Air conditioning unit not working properly',
      status: 'Completed',
      priority: 'High',
      date: 'Nov 15, 2024',
      completedDate: 'Nov 18, 2024'
    },
    {
      id: 3,
      title: 'Light Bulb Replacement',
      description: 'Hallway light bulb needs replacement',
      status: 'Pending',
      priority: 'Low',
      date: 'Dec 1, 2024'
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200'
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Pending': return 'bg-amber-100 text-amber-800 border-amber-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-600'
      case 'Medium': return 'text-amber-600'
      case 'Low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
      <div className="lg:col-span-2 space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-green-900">Maintenance Requests</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-2 md:py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm md:text-base"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Request</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
        {/* New Request Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
            <h3 className="text-base md:text-lg font-bold text-green-900 mb-4">Submit New Request</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-green-900 mb-2">Issue Title</label>
                <input
                  type="text"
                  placeholder="Brief description of the issue"
                  className="w-full p-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-900 mb-2">Priority</label>
                <select className="w-full p-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Emergency</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-green-900 mb-2">Description</label>
                <textarea
                  rows={4}
                  placeholder="Provide detailed information about the issue"
                  className="w-full p-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-900 mb-2">Upload Photos</label>
                <div className="border-2 border-dashed border-green-300 rounded-lg p-6 text-center hover:bg-green-50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                  Submit Request
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2.5 border border-green-300 text-green-700 rounded-lg font-medium hover:bg-green-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Requests List */}
        <div className="space-y-3 md:space-y-4">
          {requests.map((request) => (
            <div key={request.id} className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 space-y-2 sm:space-y-0">
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 mb-2">
                    <h3 className="text-base md:text-lg font-semibold text-green-900">{request.title}</h3>
                    <span className={`text-xs font-medium ${getPriorityColor(request.priority)}`}>
                      {request.priority} Priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{request.description}</p>
                </div>
                <span className={`px-3 py-1.5 text-xs font-medium rounded-full border ${getStatusColor(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4 text-gray-600">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>Submitted: {request.date}</span>
                  </span>
                  {request.assignedTo && (
                    <span className="flex items-center space-x-1">
                      <Wrench className="w-4 h-4" />
                      <span>Assigned to: {request.assignedTo}</span>
                    </span>
                  )}
                </div>
                {request.status === 'Completed' && (
                  <span className="flex items-center space-x-1 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span>Completed: {request.completedDate}</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4 md:space-y-6">
        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-green-900 mb-4">Request Summary</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Requests</span>
              <span className="text-2xl font-bold text-green-900">3</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">In Progress</span>
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Completed</span>
              <span className="text-2xl font-bold text-green-600">1</span>
            </div>
          </div>
        </div>

        {/* Common Issues */}
        <div className="bg-green-50 rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Common Issues</h3>
          
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-white rounded-lg border border-green-200 hover:bg-green-50 transition-colors">
              <p className="text-sm font-medium text-green-900">Plumbing Issues</p>
            </button>
            <button className="w-full text-left p-3 bg-white rounded-lg border border-green-200 hover:bg-green-50 transition-colors">
              <p className="text-sm font-medium text-green-900">Electrical Problems</p>
            </button>
            <button className="w-full text-left p-3 bg-white rounded-lg border border-green-200 hover:bg-green-50 transition-colors">
              <p className="text-sm font-medium text-green-900">HVAC Issues</p>
            </button>
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="bg-red-50 rounded-xl shadow-sm border border-red-200 p-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Emergency?</h3>
              <p className="text-sm text-red-700 mb-3">For urgent issues, call our 24/7 emergency line immediately.</p>
              <a
                href="tel:+15559999999"
                className="block text-center px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
              >
                Call Emergency Line
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
