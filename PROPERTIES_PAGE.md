# Properties Page Documentation

## Overview
A dedicated properties browsing page with infinite scroll pagination, advanced filtering, and search functionality.

## Features

### ✅ Infinite Scroll Pagination
- Loads 50 properties per page
- Automatically loads more when user scrolls to bottom
- No visible page numbers - seamless scrolling experience
- Uses Intersection Observer API for efficient detection
- Loading spinner shows while fetching new data

### ✅ Filtering System
- **Type Filter**: All Properties / For Rent / For Sale
- **Search**: Search by property name or location
- **Advanced Filters**:
  - Min/Max Price
  - Minimum Bedrooms
  - Minimum Bathrooms
  - Location filter
- Filter toggle button to show/hide advanced filters
- Clear all filters button

### ✅ URL Parameters
- Filter state persists in URL
- Example: `/properties?type=rent&search=apartment`
- Shareable URLs with filters applied
- Browser back/forward navigation works

### ✅ Responsive Design
- Mobile-first design
- Grid layout: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- Touch-friendly filter controls
- Optimized for all screen sizes

## Routes

```
/properties - Main properties page
/properties?type=rent - Filter by rent
/properties?type=sale - Filter by sale
/properties?search=apartment - Search query
```

## Component Structure

```
PropertiesPage
├── Header (with logo and dashboard link)
├── Search Bar
├── Filter Tabs (All/Rent/Sale)
├── Advanced Filters (collapsible)
├── Properties Grid
│   └── PropertyCard (multiple)
├── Loading Indicator
└── Intersection Observer Target
```

## How Infinite Scroll Works

1. **Initial Load**: Loads first 50 properties on page mount
2. **Scroll Detection**: Intersection Observer watches a target div at bottom
3. **Trigger**: When target becomes visible (user scrolls near bottom)
4. **Load More**: Fetches next 50 properties
5. **Append**: New properties added to existing list
6. **Repeat**: Process continues until no more properties

## Implementation Details

### State Management
```typescript
const [properties, setProperties] = useState<Property[]>([])
const [page, setPage] = useState(1)
const [loading, setLoading] = useState(false)
const [hasMore, setHasMore] = useState(true)
const [filterType, setFilterType] = useState<'all' | 'rent' | 'sale'>('all')
```

### Intersection Observer
```typescript
useEffect(() => {
  const observer = new IntersectionObserver(
    entries => {
      if (entries[0].isIntersecting && hasMore && !loading) {
        loadMoreProperties()
      }
    },
    { threshold: 0.1 }
  )
  // ...
}, [loadMoreProperties, hasMore, loading])
```

### Load More Function
```typescript
const loadMoreProperties = useCallback(async () => {
  if (loading || !hasMore) return
  
  setLoading(true)
  // Fetch properties from API
  const newProperties = await fetchProperties(page, filterType)
  
  setProperties(prev => [...prev, ...newProperties])
  setPage(prev => prev + 1)
  setLoading(false)
}, [page, loading, hasMore, filterType])
```

## Backend Integration

### Required API Endpoint

```
GET /api/properties

Query Parameters:
- page: number (default: 1)
- limit: number (default: 50)
- type: 'all' | 'rent' | 'sale'
- search: string
- minPrice: number
- maxPrice: number
- beds: number
- baths: number
- location: string

Response:
{
  properties: Property[],
  total: number,
  page: number,
  hasMore: boolean
}
```

### Example API Call
```typescript
const fetchProperties = async (
  page: number,
  type: string,
  filters: FilterOptions
) => {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: '50',
    type,
    ...filters
  })
  
  const response = await fetch(`/api/properties?${params}`)
  return response.json()
}
```

## Performance Optimizations

1. **Debounced Search**: Search input debounced to avoid excessive API calls
2. **Memoized Callbacks**: useCallback prevents unnecessary re-renders
3. **Lazy Loading**: Only loads properties when needed
4. **Efficient Observer**: Single observer for all scroll detection
5. **Conditional Rendering**: Only renders visible components

## User Experience

### Loading States
- Initial load: Shows loading spinner
- Loading more: Shows spinner at bottom
- No results: Shows empty state with message
- End of list: Shows "reached the end" message

### Filter Behavior
- Changing filters resets to page 1
- Filters apply immediately
- URL updates with filter changes
- Clear filters button resets all

### Navigation
- "View Details" button on each property card
- Links to properties page from landing page
- Dashboard link in header
- Logo links back to home

## Mobile Considerations

- Touch-friendly buttons (min 44x44px)
- Swipe-friendly cards
- Collapsible filters to save space
- Optimized grid for small screens
- Fast scroll performance

## Future Enhancements

1. **Map View**: Toggle between grid and map view
2. **Save Searches**: Save filter combinations
3. **Favorites**: Save favorite properties
4. **Compare**: Compare multiple properties
5. **Sort Options**: Sort by price, date, popularity
6. **Virtual Scrolling**: For even better performance with thousands of properties
7. **Image Lazy Loading**: Load images as they come into view
8. **Filter Presets**: Quick filter buttons (e.g., "Under $2000", "Pet Friendly")

## Testing Checklist

- [ ] Infinite scroll loads more properties
- [ ] Filters work correctly
- [ ] Search functionality works
- [ ] URL parameters update
- [ ] Mobile responsive
- [ ] Loading states display
- [ ] Empty states display
- [ ] End of list message shows
- [ ] Browser back/forward works
- [ ] Property cards link correctly

## Usage

### Navigate to Properties Page
```tsx
<Link to="/properties">View All Properties</Link>
```

### With Filters
```tsx
<Link to="/properties?type=rent">View Rentals</Link>
<Link to="/properties?type=sale">View Sales</Link>
```

### Programmatic Navigation
```tsx
import { useNavigate } from 'react-router-dom'

const navigate = useNavigate()
navigate('/properties?type=rent&search=apartment')
```
