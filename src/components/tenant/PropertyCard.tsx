import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Bed, Bath, Maximize, Heart, MessageSquare } from 'lucide-react'
import ChatBox from './ChatBox'

interface PropertyCardProps {
  image?: string
  title: string
  location: string
  price: number
  beds: number
  baths: number
  sqft: number
  type: 'rent' | 'sale'
  featured?: boolean
  landlordName?: string
  landlordRole?: 'landlord' | 'agent'
  onContact?: () => void
}

export default function PropertyCard({
  title,
  location,
  price,
  beds,
  baths,
  sqft,
  type,
  featured = false,
  landlordName = 'Property Owner',
  landlordRole = 'landlord',
  onContact
}: PropertyCardProps) {
  const [chatOpen, setChatOpen] = useState(false)

  const handleContactClick = () => {
    if (onContact) {
      onContact()
    } else {
      setChatOpen(true)
    }
  }

  return (
    <>
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-green-100 to-emerald-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-green-200 rounded-full opacity-50"></div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-2 sm:top-4 left-2 sm:left-4 flex gap-1 sm:gap-2 flex-wrap">
          {featured && (
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </span>
          )}
          <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-semibold capitalize">
            For {type}
          </span>
        </div>

        {/* Favorite Button */}
        <button className="absolute top-2 sm:top-4 right-2 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center hover:bg-green-50 transition-colors shadow-md">
          <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 hover:text-red-500" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
          {title}
        </h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
          <span className="text-xs sm:text-sm truncate">{location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center justify-start mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center space-x-3 sm:space-x-4 text-gray-600">
            <div className="flex items-center space-x-1">
              <Bed className="w-4 h-4" />
              <span className="text-sm">{beds}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="w-4 h-4" />
              <span className="text-sm">{baths}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Maximize className="w-4 h-4" />
              <span className="text-xs sm:text-sm">{sqft} sqft</span>
            </div>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-green-600">${price.toLocaleString()}</span>
              <span className="text-gray-600 text-sm ml-1">/{type === 'rent' ? 'month' : 'total'}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button 
              onClick={handleContactClick}
              className="p-2 border border-green-500 text-green-600 rounded-lg hover:bg-green-50 transition-all flex-shrink-0"
              title="Contact owner"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
            <Link to="/properties" className="flex-1 sm:flex-none">
              <button className="w-full px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all text-sm whitespace-nowrap">
                View Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>

    {/* Chat Box */}
    <ChatBox
      isOpen={chatOpen}
      onClose={() => setChatOpen(false)}
      recipientName={landlordName}
      recipientRole={landlordRole}
      propertyTitle={title}
    />
    </>
  )
}
