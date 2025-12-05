import { useState } from 'react'
import { MessageSquare, Search, MoreVertical } from 'lucide-react'
import ChatBox from './ChatBox'

interface Conversation {
  id: string
  recipientName: string
  recipientRole: 'landlord' | 'agent'
  propertyTitle: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
  avatar?: string
}

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [conversations] = useState<Conversation[]>([
    {
      id: '1',
      recipientName: 'John Smith',
      recipientRole: 'landlord',
      propertyTitle: 'Modern Downtown Apartment',
      lastMessage: 'The property is available for viewing this weekend.',
      lastMessageTime: new Date(Date.now() - 1800000),
      unreadCount: 2
    },
    {
      id: '2',
      recipientName: 'Sarah Johnson',
      recipientRole: 'agent',
      propertyTitle: 'Luxury Penthouse Suite',
      lastMessage: 'I can schedule a tour for you tomorrow at 2 PM.',
      lastMessageTime: new Date(Date.now() - 7200000),
      unreadCount: 0
    },
    {
      id: '3',
      recipientName: 'Michael Chen',
      recipientRole: 'landlord',
      propertyTitle: 'Cozy Studio Loft',
      lastMessage: 'Thank you for your interest. Let me know if you have any questions.',
      lastMessageTime: new Date(Date.now() - 86400000),
      unreadCount: 1
    }
  ])

  const filteredConversations = conversations.filter(conv =>
    conv.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / 3600000)
    
    if (hours < 1) {
      const minutes = Math.floor(diff / 60000)
      return `${minutes}m`
    } else if (hours < 24) {
      return `${hours}h`
    } else {
      const days = Math.floor(hours / 24)
      return `${days}d`
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Messages</h2>
            <p className="text-sm text-gray-600">
              {conversations.filter(c => c.unreadCount > 0).length} unread conversations
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-transparent"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="space-y-2">
        {filteredConversations.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No conversations found</p>
            <p className="text-sm text-gray-500 mt-2">
              Start chatting with landlords or agents about properties
            </p>
          </div>
        ) : (
          filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation)}
              className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                conversation.unreadCount > 0
                  ? 'bg-green-50 border-green-200'
                  : 'bg-white border-gray-200 hover:border-green-200'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">{conversation.recipientName[0]}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {conversation.recipientName}
                    </h3>
                    <span className="text-xs text-gray-500 ml-2">
                      {formatTime(conversation.lastMessageTime)}
                    </span>
                  </div>
                  
                  <p className="text-xs text-green-600 mb-1 capitalize">
                    {conversation.recipientRole} • {conversation.propertyTitle}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <p className={`text-sm truncate ${
                      conversation.unreadCount > 0 ? 'font-semibold text-gray-900' : 'text-gray-600'
                    }`}>
                      {conversation.lastMessage}
                    </p>
                    {conversation.unreadCount > 0 && (
                      <span className="ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full flex-shrink-0">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                </div>

                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Chat Box */}
      {selectedConversation && (
        <ChatBox
          isOpen={!!selectedConversation}
          onClose={() => setSelectedConversation(null)}
          recipientName={selectedConversation.recipientName}
          recipientRole={selectedConversation.recipientRole}
          propertyTitle={selectedConversation.propertyTitle}
          conversationId={selectedConversation.id}
        />
      )}
    </div>
  )
}
