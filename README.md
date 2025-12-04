# Tenant Dashboard

A modern, comprehensive real estate tenant dashboard built with React, TypeScript, and Tailwind CSS. Features a clean light green color scheme for a fresh, welcoming user experience.

## Features

### 1. Property Overview
- Property details and address
- Unit specifications (square footage, rooms, floor)
- Amenities list
- Property manager contact information
- 24/7 emergency contact

### 2. Rent & Payments
- Current balance display
- Secure payment portal
- Payment history with receipts
- Multiple payment methods (Credit Card, ACH)
- Auto-pay setup option
- Late fee notifications
- Lease summary

### 3. Maintenance Requests
- Submit new maintenance requests with photos
- Track request status (Pending, In Progress, Completed)
- Priority levels (Low, Medium, High, Emergency)
- Request history
- Common issues quick access
- Emergency maintenance hotline

### 4. Notifications
- Real-time updates for payments, maintenance, and events
- Customizable notification preferences
- Multiple delivery methods (Email, SMS, Push)
- Unread notification tracking
- Notification categories

### 5. Lease Agreement
- Digital lease document access
- Key terms and conditions
- Important dates tracking
- Related documents (inspection reports, parking agreements)
- Lease renewal requests
- Move-out notice submission

### 6. Community
- Community events calendar
- Building announcements
- Neighborhood information

### 7. Feedback & Support
- Anonymous feedback submission
- Satisfaction surveys
- Help center access

### 8. Account Settings
- Personal information management
- Notification preferences
- Contact details updates
- Language and accessibility options

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool
- **React Router** - Navigation (ready for multi-page setup)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Color Scheme

The dashboard uses a light green color palette:
- Primary: `#22c55e` (Green 500)
- Secondary: `#dcfce7` (Green 100)
- Background: `#f0fdf4` (Green 50)
- Accent: `#86efac` (Green 300)

## Project Structure

```
src/
├── components/
│   ├── PropertyOverview.tsx
│   ├── RentPayment.tsx
│   ├── MaintenanceRequests.tsx
│   ├── Notifications.tsx
│   └── LeaseAgreement.tsx
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Future Enhancements

- Backend API integration
- Real payment gateway (Stripe, PayPal)
- Smart home device integration
- Mobile app version
- Multi-language support
- Dark mode
- Document e-signature
- Tenant-to-tenant messaging
- Maintenance scheduling calendar

## Security Features

- Secure authentication (ready for implementation)
- SSL encryption
- Two-factor authentication support
- Secure payment processing
- Data privacy compliance

## License

MIT
