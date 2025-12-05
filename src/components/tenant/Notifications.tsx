import { Bell, Calendar, Wrench, DollarSign, Users, X } from 'lucide-react'

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      type: 'payment',
      title: 'Rent Payment Due Soon',
      message: 'Your rent payment of $2,500 is due on December 1st',
      time: '2 hours ago',
      read: false,
      icon: DollarSign,
      color: 'green'
    },
    {
      id: 2,
      type: 'maintenance',
      title: 'Maintenance Request Update',
      message: 'Your kitchen faucet repair is now in progress',
      time: '5 hours ago',
      read: false,
      icon: Wrench,
      color: 'blue'
    },
    {
      id: 3,
      type: 'event',
      title: 'Community Event This Weekend',
      message: 'Join us for the Building BBQ Social on Saturday at 2 PM',
      time: '1 day ago',
      read: true,
      icon: Calendar,
      color: 'purple'
    },
    {
      id: 4,
      type: 'announcement',
      title: 'Building Maintenance Notice',
      message: 'Scheduled elevator maintenance on Dec 10th from 9 AM - 12 PM',
      time: '2 days ago',
      read: true,
      icon: Bell,
      color: 'amber'
    },
    {
      id: 5,
      type: 'community',
      title: 'New Tenant Welcome',
      message: 'Welcome our new neighbors in Unit 5C!',
      time: '3 days ago',
      read: true,
      icon: Users,
      color: 'green'
    },
  ]

  const getColorClasses = (color: string, read: boolean) => {
    const opacity = read ? '50' : '100'
    const bgOpacity = read ? '50' : '100'
    
    switch (color) {
      case 'green':
        return {
          bg: `bg-green-${bgOpacity}`,
          text: `text-green-600`,
          border: `border-green-200`
        }
      case 'blue':
        return {
          bg: `bg-blue-${bgOpacity}`,
          text: `text-blue-600`,
          border: `border-blue-200`
        }
      case 'purple':
        return {
          bg: `bg-purple-${bgOpacity}`,
          text: `text-purple-600`,
          border: `border-purple-200`
        }
      case 'amber':
        return {
          bg: `bg-amber-${bgOpacity}`,
          text: `text-amber-600`,
          border: `border-amber-200`
        }
      default:
        return {
          bg: `bg-gray-${bgOpacity}`,
          text: `text-gray-600`,
          border: `border-gray-200`
        }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-900">Notifications</h2>
            <button className="text-sm text-green-600 hover:text-green-700 font-medium">
              Mark all as read
            </button>
          </div>

          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = notification.icon
              const colors = getColorClasses(notification.color, notification.read)
              
              return (
                <div
                  key={notification.id}
                  className={`flex items-start space-x-4 p-4 rounded-lg border transition-all ${
                    notification.read 
                      ? 'bg-gray-50 border-gray-200' 
                      : 'bg-green-50 border-green-200 shadow-sm'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${notification.read ? 'bg-gray-100' : colors.bg}`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`font-semibold ${notification.read ? 'text-gray-700' : 'text-green-900'}`}>
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-green-500 rounded-full ml-2 mt-2"></span>
                      )}
                    </div>
                    <p className={`text-sm ${notification.read ? 'text-gray-500' : 'text-gray-700'} mb-2`}>
                      {notification.message}
                    </p>
                    <span className="text-xs text-gray-500">{notification.time}</span>
                  </div>

                  <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Notification Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Notification Preferences</h3>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Payment Reminders</span>
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Maintenance Updates</span>
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Community Events</span>
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Building Announcements</span>
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
            </label>
          </div>
        </div>

        {/* Notification Methods */}
        <div className="bg-green-50 rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Delivery Methods</h3>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
              <div>
                <p className="text-sm font-medium text-green-900">Email</p>
                <p className="text-xs text-gray-600">john.doe@example.com</p>
              </div>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
              <div>
                <p className="text-sm font-medium text-green-900">SMS</p>
                <p className="text-xs text-gray-600">+1 (555) 123-4567</p>
              </div>
            </label>
            <label className="flex items-center space-x-3">
              <input type="checkbox" defaultChecked className="rounded text-green-500" />
              <div>
                <p className="text-sm font-medium text-green-900">Push Notifications</p>
                <p className="text-xs text-gray-600">Mobile app</p>
              </div>
            </label>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-green-200 p-6">
          <h3 className="text-lg font-bold text-green-900 mb-4">Summary</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Unread</span>
              <span className="text-lg font-bold text-green-600">2</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">This Week</span>
              <span className="text-lg font-bold text-gray-900">5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
