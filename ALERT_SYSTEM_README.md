# Alert Messaging System - Implementation Guide

## Overview
The Alert Messaging System is a comprehensive solution that allows administrators to send emergency alerts and heatwave warnings to users via SMS, while providing users with real-time alert notifications on the website.

## Features Implemented

### 🔹 Admin Side (Backend Features)

#### 1. Enhanced Admin Dashboard (`AdminDashboard.jsx`)
- **Target Group Selection**: Choose from multiple target groups:
  - All Registered Users
  - City Specific users
  - High Risk Areas
  - Elderly & Vulnerable users

- **Message Templates**: Pre-built templates for different scenarios:
  - Heatwave Warning
  - Shelter Available
  - Safety Tips
  - Extreme Heat Alert
  - Shelter Capacity Warning

- **Alert Level Management**: 4 levels of urgency:
  - 🟢 Low - Informational
  - 🟡 Moderate - Caution
  - 🟠 High - Warning
  - 🔴 Critical - Emergency

- **Real-time Statistics**: Track alerts sent, success rates, and user engagement

#### 2. SMS Service Integration (`sms.js`)
- **Mock SMS Provider**: Simulates real SMS delivery with realistic delays
- **User Management**: Mock user database with subscription status
- **Delivery Tracking**: Success/failure tracking with detailed logs
- **Retry Logic**: Automatic retry for failed deliveries
- **Analytics**: Comprehensive statistics and reporting

### 🔹 User Side (Frontend Features)

#### 1. Enhanced Home Page (`Home.jsx`)
- **Prominent Alert Display**: 
  - Weather-based alerts (High/Extreme heatwave risk)
  - City-specific alerts from admin
  - Real-time alert notifications

- **SMS Subscription Management**:
  - Subscribe/unsubscribe to SMS alerts
  - Phone number validation
  - Subscription status display

- **Alert Categories**:
  - Heatwave warnings with temperature data
  - Shelter availability updates
  - Safety tips and guidelines
  - Emergency contact information

#### 2. Enhanced Profile Page (`Profile.jsx`)
- **SMS Notification Settings**:
  - Toggle SMS subscription on/off
  - Phone number management
  - City-based alert preferences

- **Account Information**:
  - User ID and account type
  - Member since date
  - Last login tracking

## Technical Implementation

### File Structure
```
src/
├── pages/
│   ├── AdminDashboard.jsx    # Enhanced admin interface
│   ├── Home.jsx             # Enhanced user home with alerts
│   └── Profile.jsx          # Enhanced profile with SMS settings
├── services/
│   ├── alerts.js            # Alert management (existing)
│   └── sms.js               # SMS service integration (new)
└── components/
    └── (existing components)
```

### Key Components

#### 1. Alert Templates System
```javascript
const ALERT_TEMPLATES = [
  {
    id: 'heatwave-warning',
    name: 'Heatwave Warning',
    category: 'Weather',
    template: '⚠️ HEATWAVE ALERT for {city}: Temperature expected to reach {temp}°C...',
    variables: ['city', 'temp', 'shelter']
  },
  // ... more templates
]
```

#### 2. SMS Service Functions
```javascript
// Send SMS alert to target users
export async function sendSMSAlert({ city, message, level, targetGroup, templateId })

// Get SMS delivery statistics
export function getSMSStats()

// Manage user subscriptions
export function subscribeUserToSMS(userId, phoneNumber)
export function unsubscribeUserFromSMS(userId)
```

#### 3. Alert Display System
- **Weather-based Alerts**: Automatically triggered by temperature/humidity thresholds
- **Admin Alerts**: City-specific alerts sent by administrators
- **Real-time Updates**: Alerts update based on user location and city

## Usage Instructions

### For Administrators

1. **Access Admin Dashboard**:
   - Login with admin credentials
   - Navigate to Admin Dashboard

2. **Send Alert**:
   - Select target group (All Users, City Specific, etc.)
   - Choose city/area
   - Select alert level (Low, Moderate, High, Critical)
   - Pick a template or write custom message
   - Click "Send SMS Alert"

3. **Monitor Results**:
   - View recent alerts in sidebar
   - Check delivery statistics
   - Monitor success rates

### For Users

1. **View Alerts**:
   - Alerts appear prominently on Home page
   - Weather-based alerts show automatically
   - City-specific alerts from admin display in real-time

2. **Manage SMS Subscriptions**:
   - Click "Subscribe to SMS" on Home page
   - Enter phone number in modal
   - Or manage in Profile settings

3. **Profile Management**:
   - Update phone number and city
   - Toggle SMS notifications on/off
   - View account information

## Alert Types and Templates

### 1. Heatwave Warning
- **Template**: `⚠️ HEATWAVE ALERT for {city}: Temperature expected to reach {temp}°C. Avoid outdoor activities 11AM-4PM. Use nearest cooling shelter: {shelter}`
- **Variables**: city, temp, shelter
- **Trigger**: High temperature thresholds

### 2. Shelter Available
- **Template**: `🏠 COOLING SHELTER OPEN in {city}: {shelter_name} at {address} has {capacity} capacity. Contact: {phone}`
- **Variables**: city, shelter_name, address, capacity, phone
- **Trigger**: New shelter openings

### 3. Safety Tips
- **Template**: `🛡️ STAY SAFE in {city}: Drink water every 15 mins, wear light clothes, avoid direct sun 11AM-4PM. Call 108 for emergencies.`
- **Variables**: city
- **Trigger**: Preventive messaging

### 4. Extreme Heat Alert
- **Template**: `🚨 EXTREME HEAT ALERT for {city}: Temperature {temp}°C with {humidity}% humidity. IMMEDIATE action required. Seek shelter now!`
- **Variables**: city, temp, humidity
- **Trigger**: Critical temperature conditions

### 5. Shelter Capacity Warning
- **Template**: `⚠️ SHELTER UPDATE for {city}: {shelter_name} is {capacity_status}. Alternative: {alt_shelter} at {alt_address}`
- **Variables**: city, shelter_name, capacity_status, alt_shelter, alt_address
- **Trigger**: Shelter capacity changes

## SMS Delivery System

### Mock Implementation
- **Realistic Delays**: 500-1500ms per SMS
- **Failure Simulation**: 5% failure rate for testing
- **Retry Logic**: Automatic retry for failed deliveries
- **Delivery Tracking**: Unique message IDs and timestamps

### Real-world Integration
To integrate with real SMS providers, update the `sendSMS` function in `sms.js`:

```javascript
// Example: Twilio integration
import twilio from 'twilio'

const client = twilio(accountSid, authToken)

async function sendSMS(phoneNumber, message) {
  const result = await client.messages.create({
    body: message,
    from: '+1234567890', // Your Twilio number
    to: phoneNumber
  })
  return {
    success: true,
    messageId: result.sid,
    phoneNumber,
    deliveredAt: new Date().toISOString()
  }
}
```

## Security Considerations

1. **Phone Number Validation**: Proper format validation
2. **Rate Limiting**: Prevent spam alerts
3. **User Consent**: Clear subscription/unsubscription process
4. **Data Privacy**: Secure storage of user information
5. **Admin Authentication**: Secure admin access

## Future Enhancements

1. **Push Notifications**: Browser push notifications
2. **Email Alerts**: Email as alternative to SMS
3. **Multi-language Support**: Alerts in local languages
4. **Geofencing**: Location-based alert targeting
5. **Analytics Dashboard**: Detailed reporting and analytics
6. **API Integration**: REST API for external systems
7. **Webhook Support**: Real-time alert delivery status

## Testing

### Test Scenarios
1. **Admin sends alert to all users**
2. **Admin sends city-specific alert**
3. **User subscribes to SMS**
4. **User receives alert on website**
5. **User receives SMS notification**
6. **User unsubscribes from SMS**

### Mock Data
- 10 mock users with different cities
- Various subscription statuses
- Sample alerts for testing

## Conclusion

The Alert Messaging System provides a comprehensive solution for emergency communication during heatwave events. It combines real-time weather monitoring with targeted SMS delivery and user-friendly interfaces for both administrators and users.

The system is designed to be scalable, secure, and easily integrable with real SMS providers for production use.
