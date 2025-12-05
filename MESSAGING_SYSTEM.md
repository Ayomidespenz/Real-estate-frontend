# Messaging System Documentation

## Overview
The messaging system allows tenants to communicate with landlords and agents about properties before renting. This enables inquiries, negotiations, and scheduling viewings.

## Components

### 1. ChatBox (`src/components/ChatBox.tsx`)
A full-featured chat interface with:
- Real-time messaging UI
- Message history display
- File/image attachment buttons
- Timestamp formatting
- Read/unread status
- Video/phone call buttons (UI only)
- Property context display

**Props:**
```typescript
{
  isOpen: boolean
  onClose: () => void
  recipientName: string
  recipientRole: 'landlord' | 'agent'
  propertyTitle?: string
  conversationId?: string
}
```

### 2. Messages (`src/components/Messages.tsx`)
Inbox/conversation list component with:
- List of all conversations
- Search functionality
- Unread message counts
- Last message preview
- Conversation filtering
- Opens ChatBox when conversation is clicked

### 3. PropertyCard (Updated)
Added "Contact" button with message icon:
- Opens ChatBox directly from property card
- Pre-fills property and owner information
- Allows instant communication about specific properties

## User Flow

### For Tenants:
1. **From Property Card:**
   - Browse properties on landing page or dashboard
   - Click message icon on property card
   - ChatBox opens with property context
   - Start conversation with landlord/agent

2. **From Messages Tab:**
   - Navigate to Messages tab in dashboard
   - View all conversations
   - Search for specific conversations
   - Click conversation to continue chatting

### For Landlords/Agents:
- Receive messages from interested tenants
- Respond to inquiries
- Schedule property viewings
- Negotiate terms

## Features

### Current Implementation:
- ✅ Real-time chat UI
- ✅ Message history
- ✅ Conversation list
- ✅ Search conversations
- ✅ Unread message indicators
- ✅ Property context in chat
- ✅ Timestamp formatting
- ✅ File attachment UI
- ✅ Responsive design

### TODO - Backend Integration:

#### Required API Endpoints:

```
GET /api/conversations
Response: [
  {
    id: string
    participants: [{ id, name, role }]
    propertyId: string
    propertyTitle: string
    lastMessage: { content, timestamp, senderId }
    unreadCount: number
  }
]

GET /api/conversations/:id/messages
Response: [
  {
    id: string
    conversationId: string
    senderId: string
    content: string
    timestamp: Date
    isRead: boolean
    attachments: [{ url, type, name }]
  }
]

POST /api/conversations
Body: {
  recipientId: string
  propertyId: string
  initialMessage: string
}
Response: { conversationId: string }

POST /api/conversations/:id/messages
Body: {
  content: string
  attachments?: [{ file }]
}
Response: { messageId: string }

PUT /api/conversations/:id/read
Mark all messages as read

POST /api/conversations/:id/attachments
Upload file attachments
```

#### Database Schema:

```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY,
  property_id UUID REFERENCES properties(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE conversation_participants (
  id UUID PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id),
  user_id UUID REFERENCES users(id),
  joined_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(conversation_id, user_id)
);

CREATE TABLE messages (
  id UUID PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id),
  sender_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE message_attachments (
  id UUID PRIMARY KEY,
  message_id UUID REFERENCES messages(id),
  file_url TEXT NOT NULL,
  file_type VARCHAR(50),
  file_name VARCHAR(255),
  file_size INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Real-time Integration

### WebSocket Implementation (Recommended):

```typescript
// Example WebSocket setup
const socket = io('ws://your-backend-url')

socket.on('connect', () => {
  socket.emit('join', { userId, conversationId })
})

socket.on('new_message', (message) => {
  // Update messages state
  setMessages(prev => [...prev, message])
})

socket.on('message_read', ({ messageId }) => {
  // Update read status
})
```

### Alternative: Polling
If WebSockets aren't available, implement polling:
```typescript
useEffect(() => {
  const interval = setInterval(() => {
    fetchNewMessages()
  }, 5000) // Poll every 5 seconds
  
  return () => clearInterval(interval)
}, [conversationId])
```

## Security Considerations

1. **Authentication:**
   - Verify user identity before allowing access to conversations
   - Only show conversations user is part of

2. **Authorization:**
   - Users can only view their own conversations
   - Validate sender ID matches authenticated user

3. **Content Moderation:**
   - Implement profanity filter
   - Flag inappropriate content
   - Allow reporting messages

4. **File Uploads:**
   - Validate file types (images, PDFs only)
   - Limit file size (e.g., 10MB max)
   - Scan for malware
   - Store in secure cloud storage (S3, etc.)

## Notifications

### Email Notifications:
- Send email when new message received
- Include message preview
- Link to conversation

### Push Notifications:
- Real-time browser notifications
- Mobile app notifications (if applicable)

### In-App Notifications:
- Badge count on Messages tab
- Toast notification for new messages

## Future Enhancements

1. **Rich Media:**
   - Image preview in chat
   - Video messages
   - Voice messages
   - Document sharing

2. **Advanced Features:**
   - Message reactions (like, love, etc.)
   - Message editing/deletion
   - Typing indicators
   - Online/offline status
   - Message search within conversation
   - Conversation archiving

3. **Video/Voice Calls:**
   - Integrate WebRTC for video calls
   - Schedule virtual property tours
   - Record call history

4. **AI Assistant:**
   - Auto-suggest responses
   - FAQ bot for common questions
   - Language translation

5. **Group Chats:**
   - Multiple tenants interested in same property
   - Property management team chats

## Testing

### Manual Testing Checklist:
- [ ] Send message from property card
- [ ] View conversation list
- [ ] Search conversations
- [ ] Send multiple messages
- [ ] Check unread count updates
- [ ] Test on mobile devices
- [ ] Test file attachment UI
- [ ] Verify timestamps display correctly

### Automated Tests (TODO):
```typescript
describe('ChatBox', () => {
  it('should send message on form submit', () => {})
  it('should display messages in correct order', () => {})
  it('should format timestamps correctly', () => {})
  it('should close on X button click', () => {})
})

describe('Messages', () => {
  it('should filter conversations by search', () => {})
  it('should show unread count', () => {})
  it('should open chat on conversation click', () => {})
})
```

## Usage Examples

### Opening chat from property card:
```tsx
<PropertyCard
  title="Modern Apartment"
  landlordName="John Smith"
  landlordRole="landlord"
  // ... other props
/>
```

### Using Messages component:
```tsx
<Messages />
```

### Programmatic chat opening:
```tsx
const [chatOpen, setChatOpen] = useState(false)

<button onClick={() => setChatOpen(true)}>
  Contact Owner
</button>

<ChatBox
  isOpen={chatOpen}
  onClose={() => setChatOpen(false)}
  recipientName="John Smith"
  recipientRole="landlord"
  propertyTitle="Modern Apartment"
/>
```
