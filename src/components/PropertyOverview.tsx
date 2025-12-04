import { MapPin, Phone, Mail, Home, Ruler, Users } from 'lucide-react'

export default function PropertyOverview() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
      {/* Property Details Card */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold text-green-900 mb-4 md:mb-6">Property Details</h2>
        
        <div className="space-y-4 md:space-y-6">
          {/* Property Image */}
          <div className="w-full h-40 md:h-48 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
            <Home className="w-12 h-12 md:w-16 md:h-16 text-green-400" />
          </div>

          {/* Property Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-green-500 mt-1" />
              <div>
                <p className="text-sm font-medium text-green-900">Address</p>
                <p className="text-sm text-gray-600">Greenview Apartments</p>
                <p className="text-sm text-gray-600">123 Oak Street, Unit 4B</p>
                <p className="text-sm text-gray-600">San Francisco, CA 94102</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Ruler className="w-5 h-5 text-green-500 mt-1" />
              <div>
                <p className="text-sm font-medium text-green-900">Unit Details</p>
                <p className="text-sm text-gray-600">850 sq ft</p>
                <p className="text-sm text-gray-600">2 Bed, 1 Bath</p>
                <p className="text-sm text-gray-600">4th Floor</p>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <p className="text-sm font-medium text-green-900 mb-3">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {['Parking', 'Gym', 'Pool', 'Laundry', 'Pet Friendly', 'Balcony'].map((amenity) => (
                <span
                  key={amenity}
                  className="px-3 py-1.5 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Card */}
      <div className="space-y-4 md:space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-green-900 mb-4">Property Manager</h3>
          
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-green-900">Sarah Johnson</p>
              <p className="text-sm text-gray-600">Property Manager</p>
            </div>
          </div>

          <div className="space-y-3">
            <a href="tel:+15551234567" className="flex items-center space-x-3 p-3 hover:bg-green-50 rounded-lg transition-colors">
              <Phone className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-700">+1 (555) 123-4567</span>
            </a>
            <a href="mailto:sarah@greenview.com" className="flex items-center space-x-3 p-3 hover:bg-green-50 rounded-lg transition-colors">
              <Mail className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-700">sarah@greenview.com</span>
            </a>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl shadow-sm border border-red-200 p-4 md:p-6">
          <h3 className="text-base md:text-lg font-bold text-red-900 mb-2">Emergency Contact</h3>
          <p className="text-sm text-red-700 mb-4">24/7 Emergency Maintenance</p>
          <a
            href="tel:+15559999999"
            className="block w-full text-center px-4 py-2.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            Call Emergency Line
          </a>
        </div>
      </div>
    </div>
  )
}
