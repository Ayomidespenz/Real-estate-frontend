import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal, Home, MapPin, X } from 'lucide-react'
import PropertyCard from '../components/tenant/PropertyCard'

interface Property {
  id: string
  title: string
  location: string
  price: number
  beds: number
  baths: number
  sqft: number
  type: 'rent' | 'sale'
  featured?: boolean
  landlordName: string
  landlordRole: 'landlord' | 'agent'
}

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [properties, setProperties] = useState<Property[]>([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [filterType, setFilterType] = useState<'all' | 'rent' | 'sale'>(
    (searchParams.get('type') as 'all' | 'rent' | 'sale') || 'all'
  )
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    beds: '',
    baths: '',
    location: ''
  })

  const observerTarget = useRef<HTMLDivElement>(null)

  // Mock data generator
  const generateMockProperties = (pageNum: number, type: 'all' | 'rent' | 'sale'): Property[] => {
    const properties: Property[] = []
    const startIndex = (pageNum - 1) * 50

    for (let i = 0; i < 50; i++) {
      const index = startIndex + i
      const propertyType = type === 'all' 
        ? (index % 2 === 0 ? 'rent' : 'sale')
        : type

      properties.push({
        id: `property-${index}`,
        title: `${propertyType === 'rent' ? 'Modern' : 'Luxury'} ${['Apartment', 'House', 'Condo', 'Villa', 'Townhouse'][index % 5]} ${index + 1}`,
        location: ['San Francisco, CA', 'New York, NY', 'Los Angeles, CA', 'Miami, FL', 'Seattle, WA'][index % 5],
        price: propertyType === 'rent' 
          ? Math.floor(Math.random() * 4000) + 1500
          : Math.floor(Math.random() * 900000) + 300000,
        beds: (index % 4) + 1,
        baths: (index % 3) + 1,
        sqft: Math.floor(Math.random() * 2000) + 800,
        type: propertyType,
        featured: index % 10 === 0,
        landlordName: ['John Smith', 'Sarah Johnson', 'Michael Chen', 'Emily Rodriguez'][index % 4],
        landlordRole: index % 2 === 0 ? 'landlord' : 'agent'
      })
    }

    return properties
  }

  // Load more properties
  const loadMoreProperties = useCallback(async () => {
    if (loading || !hasMore) return

    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      const newProperties = generateMockProperties(page, filterType)
      
      if (newProperties.length < 50) {
        setHasMore(false)
      }

      setProperties(prev => [...prev, ...newProperties])
      setPage(prev => prev + 1)
      setLoading(false)
    }, 1000)
  }, [page, loading, hasMore, filterType])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreProperties()
        }
      },
      { threshold: 0.1 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [loadMoreProperties, hasMore, loading])

  // Initial load
  useEffect(() => {
    setProperties([])
    setPage(1)
    setHasMore(true)
    loadMoreProperties()
  }, [filterType])

  // Update URL params
  useEffect(() => {
    const params: Record<string, string> = {}
    if (filterType !== 'all') params.type = filterType
    if (searchQuery) params.search = searchQuery
    setSearchParams(params)
  }, [filterType, searchQuery, setSearchParams])

  const handleFilterChange = (type: 'all' | 'rent' | 'sale') => {
    setFilterType(type)
  }

  const filteredProperties = properties.filter(property => {
    const matchesSearch = searchQuery === '' || 
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesMinPrice = filters.minPrice === '' || property.price >= parseInt(filters.minPrice)
    const matchesMaxPrice = filters.maxPrice === '' || property.price <= parseInt(filters.maxPrice)
    const matchesBeds = filters.beds === '' || property.beds >= parseInt(filters.beds)
    const matchesBaths = filters.baths === '' || property.baths >= parseInt(filters.baths)
    const matchesLocation = filters.location === '' || 
      property.location.toLowerCase().includes(filters.location.toLowerCase())

    return matchesSearch && matchesMinPrice && matchesMaxPrice && matchesBeds && matchesBaths && matchesLocation
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-white border-b border-green-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-green-900">RealEstateHub</h1>
              </div>
            </Link>
            <Link 
              to="/dashboard"
              className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Title */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse Properties</h2>
          <p className="text-gray-600">
            {filteredProperties.length} properties available
            {filterType !== 'all' && ` for ${filterType}`}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by location or property name..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Type Filter Tabs */}
          <div className="flex items-center space-x-2 mt-4">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filterType === 'all'
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Properties
            </button>
            <button
              onClick={() => handleFilterChange('rent')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filterType === 'rent'
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              For Rent
            </button>
            <button
              onClick={() => handleFilterChange('sale')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filterType === 'sale'
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              For Sale
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    placeholder="Min"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    placeholder="Max"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Beds</label>
                  <input
                    type="number"
                    value={filters.beds}
                    onChange={(e) => setFilters({ ...filters, beds: e.target.value })}
                    placeholder="Any"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Baths</label>
                  <input
                    type="number"
                    value={filters.baths}
                    onChange={(e) => setFilters({ ...filters, baths: e.target.value })}
                    placeholder="Any"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    placeholder="City, State"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
                  />
                </div>
              </div>
              <button
                onClick={() => setFilters({ minPrice: '', maxPrice: '', beds: '', baths: '', location: '' })}
                className="mt-4 text-sm text-green-600 hover:text-green-700 font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              title={property.title}
              location={property.location}
              price={property.price}
              beds={property.beds}
              baths={property.baths}
              sqft={property.sqft}
              type={property.type}
              featured={property.featured}
              landlordName={property.landlordName}
              landlordRole={property.landlordRole}
            />
          ))}
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
          </div>
        )}

        {/* Intersection Observer Target */}
        <div ref={observerTarget} className="h-10" />

        {/* No More Results */}
        {!hasMore && filteredProperties.length > 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">You've reached the end of the list</p>
          </div>
        )}

        {/* No Results */}
        {filteredProperties.length === 0 && !loading && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No properties found</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  )
}
