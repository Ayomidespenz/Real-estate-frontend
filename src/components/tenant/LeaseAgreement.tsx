import { FileText, Download, Calendar, DollarSign, Shield, AlertTriangle } from 'lucide-react'

export default function LeaseAgreement() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {/* Lease Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-900">Lease Agreement</h2>
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Download PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Lease Period</p>
                <p className="font-semibold text-green-900">January 1, 2024</p>
                <p className="font-semibold text-green-900">to December 31, 2024</p>
                <p className="text-xs text-green-600 mt-2">11 months remaining</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Monthly Rent</p>
                <p className="text-2xl font-bold text-green-900">$2,500</p>
                <p className="text-xs text-gray-600 mt-1">Due on the 1st of each month</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Security Deposit</p>
                <p className="text-xl font-bold text-green-900">$2,500</p>
                <p className="text-xs text-gray-600 mt-1">Refundable at lease end</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Notice Period</p>
                <p className="text-xl font-bold text-gray-900">60 Days</p>
                <p className="text-xs text-gray-600 mt-1">Required before moving out</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Terms */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Key Terms & Conditions</h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Rent Payment</h4>
              <p className="text-sm text-gray-700">
                Rent is due on the 1st of each month. A grace period of 5 days is provided. 
                Late payments after the 5th will incur a $50 late fee.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Maintenance Responsibilities</h4>
              <p className="text-sm text-gray-700">
                Tenant is responsible for minor repairs and maintenance. Major repairs and 
                structural issues are the landlord's responsibility. Report all issues promptly.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Pet Policy</h4>
              <p className="text-sm text-gray-700">
                Pets are allowed with prior approval and a $300 pet deposit. Maximum of 2 pets. 
                Weight limit of 50 lbs per pet applies.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Subletting</h4>
              <p className="text-sm text-gray-700">
                Subletting is not permitted without written consent from the landlord. 
                Unauthorized subletting may result in lease termination.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Lease Renewal</h4>
              <p className="text-sm text-gray-700">
                Lease renewal must be discussed 90 days before expiration. Rent adjustments 
                will be communicated 60 days prior to renewal date.
              </p>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Related Documents</h3>
          
          <div className="space-y-3">
            {[
              { name: 'Lease Agreement - Signed', date: 'Jan 1, 2024', size: '2.4 MB' },
              { name: 'Move-in Inspection Report', date: 'Jan 1, 2024', size: '1.8 MB' },
              { name: 'Property Rules & Regulations', date: 'Jan 1, 2024', size: '856 KB' },
              { name: 'Parking Agreement', date: 'Jan 1, 2024', size: '524 KB' },
            ].map((doc, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-green-50 hover:border-green-200 transition-colors">
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.date} • {doc.size}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-green-100 rounded-lg transition-colors">
                  <Download className="w-4 h-4 text-green-600" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Lease Status */}
        <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-lg font-bold mb-2">Lease Status</h3>
          <p className="text-3xl font-bold mb-1">Active</p>
          <p className="text-sm text-green-100">Valid until Dec 31, 2024</p>
        </div>

        {/* Important Dates */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Important Dates</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-600 mb-1">Lease Start</p>
              <p className="font-semibold text-gray-900">January 1, 2024</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Lease End</p>
              <p className="font-semibold text-gray-900">December 31, 2024</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Renewal Discussion</p>
              <p className="font-semibold text-amber-600">October 1, 2024</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Move-out Notice By</p>
              <p className="font-semibold text-amber-600">November 1, 2024</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Quick Actions</h3>
          
          <div className="space-y-3">
            <button className="w-full p-3 bg-green-50 text-green-700 rounded-lg font-medium hover:bg-green-100 transition-colors text-sm">
              Request Lease Renewal
            </button>
            <button className="w-full p-3 bg-gray-50 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm">
              Submit Move-out Notice
            </button>
            <button className="w-full p-3 bg-gray-50 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm">
              Contact Landlord
            </button>
          </div>
        </div>

        {/* Help */}
        <div className="bg-blue-50 rounded-xl shadow-sm border border-blue-200 p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Questions?</h3>
          <p className="text-sm text-blue-700 mb-4">
            Need clarification on your lease terms? Contact our support team.
          </p>
          <button className="w-full bg-blue-500 text-white font-medium py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
            Get Help
          </button>
        </div>
      </div>
    </div>
  )
}
