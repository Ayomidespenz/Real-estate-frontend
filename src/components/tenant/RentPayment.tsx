import { DollarSign, Calendar, Download, CreditCard, AlertCircle } from 'lucide-react'

export default function RentPayment() {
  const paymentHistory = [
    { date: 'Nov 1, 2024', amount: 2500, status: 'Paid', method: 'Credit Card' },
    { date: 'Oct 1, 2024', amount: 2500, status: 'Paid', method: 'ACH Transfer' },
    { date: 'Sep 1, 2024', amount: 2500, status: 'Paid', method: 'Credit Card' },
    { date: 'Aug 1, 2024', amount: 2500, status: 'Paid', method: 'Credit Card' },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
      {/* Current Balance & Payment */}
      <div className="lg:col-span-2 space-y-4 md:space-y-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl shadow-lg p-4 md:p-6 text-white">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div>
              <p className="text-green-100 text-xs md:text-sm mb-1">Current Balance</p>
              <h2 className="text-3xl md:text-4xl font-bold">$2,500.00</h2>
            </div>
            <DollarSign className="w-10 h-10 md:w-12 md:h-12 text-green-200" />
          </div>
          
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="w-4 h-4" />
            <span className="text-xs md:text-sm">Due: December 1, 2024</span>
          </div>

          <button className="w-full bg-white text-green-600 font-semibold py-2.5 md:py-3 rounded-lg hover:bg-green-50 transition-colors text-sm md:text-base">
            Pay Now
          </button>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-green-900 mb-4">Payment Methods</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors cursor-pointer">
              <div className="flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium text-green-900">Credit Card</p>
                  <p className="text-sm text-gray-600">•••• 4242</p>
                </div>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Default</span>
            </div>

            <button className="w-full p-4 border-2 border-dashed border-green-300 rounded-lg text-green-600 hover:bg-green-50 transition-colors">
              + Add Payment Method
            </button>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-green-900 mb-4">Payment History</h3>
          
          <div className="space-y-3">
            {paymentHistory.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <p className="font-medium text-green-900">${payment.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">{payment.date}</p>
                  <p className="text-xs text-gray-500 mt-1">{payment.method}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs bg-green-200 text-green-800 px-3 py-1 rounded-full font-medium">
                    {payment.status}
                  </span>
                  <button className="p-2 hover:bg-green-100 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-green-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4 md:space-y-6">
        {/* Lease Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-green-900 mb-4">Lease Summary</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Monthly Rent</p>
              <p className="text-lg font-semibold text-green-900">$2,500</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Security Deposit</p>
              <p className="text-lg font-semibold text-green-900">$2,500</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Lease Period</p>
              <p className="text-sm font-medium text-green-900">Jan 1, 2024 - Dec 31, 2024</p>
            </div>
          </div>
        </div>

        {/* Auto-Pay */}
        <div className="bg-blue-50 rounded-xl shadow-sm border border-blue-200 p-6">
          <h3 className="text-lg font-bold text-blue-900 mb-2">Set Up Auto-Pay</h3>
          <p className="text-sm text-blue-700 mb-4">Never miss a payment. Enable automatic monthly payments.</p>
          <button className="w-full bg-blue-500 text-white font-medium py-2.5 rounded-lg hover:bg-blue-600 transition-colors">
            Enable Auto-Pay
          </button>
        </div>

        {/* Late Fee Warning */}
        <div className="bg-amber-50 rounded-xl shadow-sm border border-amber-200 p-6">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900 mb-1">Late Fee Policy</h3>
              <p className="text-sm text-amber-700">A $50 late fee applies to payments received after the 5th of the month.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
