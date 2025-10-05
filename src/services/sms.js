// SMS Service for sending alerts to users
// In a real application, this would integrate with SMS providers like Twilio, AWS SNS, etc.

// Mock user database - in real app, this would come from your backend
const MOCK_USERS = [
  { id: '1', phone: '+91-9876543210', city: 'Mumbai', name: 'Rajesh Kumar', subscribedToSms: true, isVulnerable: false },
  { id: '2', phone: '+91-9876543211', city: 'Delhi', name: 'Priya Sharma', subscribedToSms: true, isVulnerable: true },
  { id: '3', phone: '+91-9876543212', city: 'Bangalore', name: 'Amit Singh', subscribedToSms: true, isVulnerable: false },
  { id: '4', phone: '+91-9876543213', city: 'Mumbai', name: 'Sunita Patel', subscribedToSms: true, isVulnerable: true },
  { id: '5', phone: '+91-9876543214', city: 'Chennai', name: 'Vikram Reddy', subscribedToSms: true, isVulnerable: false },
  { id: '6', phone: '+91-9876543215', city: 'Kolkata', name: 'Anita Das', subscribedToSms: true, isVulnerable: true },
  { id: '7', phone: '+91-9876543216', city: 'Hyderabad', name: 'Ravi Kumar', subscribedToSms: true, isVulnerable: false },
  { id: '8', phone: '+91-9876543217', city: 'Pune', name: 'Meera Joshi', subscribedToSms: true, isVulnerable: true },
  { id: '9', phone: '+91-9876543218', city: 'Jaipur', name: 'Suresh Meena', subscribedToSms: true, isVulnerable: false },
  { id: '10', phone: '+91-9876543219', city: 'Delhi', name: 'Kavita Gupta', subscribedToSms: true, isVulnerable: true }
]

// SMS Provider configuration (mock)
const SMS_CONFIG = {
  provider: 'twilio', // or 'aws-sns', 'textlocal', etc.
  apiKey: 'mock-api-key',
  fromNumber: '+91-80000-00000',
  maxRetries: 3,
  retryDelay: 1000 // milliseconds
}

// Get users based on target group and city
function getTargetUsers(targetGroup, city = null) {
  let users = MOCK_USERS.filter(user => user.subscribedToSms)

  switch (targetGroup) {
    case 'all-users':
      return users
    case 'city-specific':
      return city ? users.filter(user => user.city.toLowerCase() === city.toLowerCase()) : []
    case 'high-risk-areas':
      // Mock: consider certain cities as high-risk
      const highRiskCities = ['delhi', 'mumbai', 'chennai', 'kolkata']
      return users.filter(user => highRiskCities.includes(user.city.toLowerCase()))
    case 'elderly-vulnerable':
      return users.filter(user => user.isVulnerable)
    default:
      return users
  }
}

// Simulate SMS sending with realistic delays and error handling
async function sendSMS(phoneNumber, message) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500))
  
  // Simulate occasional failures (5% failure rate)
  if (Math.random() < 0.05) {
    throw new Error('SMS delivery failed - network timeout')
  }
  
  // Simulate successful delivery
  return {
    success: true,
    messageId: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    phoneNumber,
    deliveredAt: new Date().toISOString()
  }
}

// Main function to send SMS alerts
export async function sendSMSAlert({ city, message, level, targetGroup, templateId }) {
  try {
    // Get target users
    const targetUsers = getTargetUsers(targetGroup, city)
    
    if (targetUsers.length === 0) {
      return {
        success: false,
        error: 'No users found for the selected target group and city',
        recipientCount: 0
      }
    }

    // Prepare message with city-specific information
    let processedMessage = message
    if (city) {
      processedMessage = message.replace(/{city}/g, city)
    }

    // Add level-specific formatting
    const levelEmojis = {
      'Low': '🟢',
      'Moderate': '🟡', 
      'High': '🟠',
      'Critical': '🔴'
    }
    
    if (level && levelEmojis[level]) {
      processedMessage = `${levelEmojis[level]} ${processedMessage}`
    }

    // Send SMS to all target users
    const results = []
    const errors = []
    
    for (const user of targetUsers) {
      try {
        const result = await sendSMS(user.phone, processedMessage)
        results.push({
          ...result,
          userId: user.id,
          userName: user.name
        })
      } catch (error) {
        errors.push({
          userId: user.id,
          userName: user.name,
          phone: user.phone,
          error: error.message
        })
      }
    }

    // Log the alert for tracking
    logAlert({
      city,
      message: processedMessage,
      level,
      targetGroup,
      templateId,
      totalRecipients: targetUsers.length,
      successfulDeliveries: results.length,
      failedDeliveries: errors.length,
      sentAt: new Date().toISOString()
    })

    return {
      success: true,
      recipientCount: results.length,
      totalTargeted: targetUsers.length,
      successfulDeliveries: results.length,
      failedDeliveries: errors.length,
      results,
      errors
    }

  } catch (error) {
    console.error('SMS Alert Error:', error)
    return {
      success: false,
      error: error.message,
      recipientCount: 0
    }
  }
}

// Log alert for analytics and tracking
function logAlert(alertData) {
  // In a real app, this would save to database
  const logs = JSON.parse(localStorage.getItem('sms_alert_logs') || '[]')
  logs.push(alertData)
  localStorage.setItem('sms_alert_logs', JSON.stringify(logs))
}

// Get SMS delivery statistics
export function getSMSStats() {
  const logs = JSON.parse(localStorage.getItem('sms_alert_logs') || '[]')
  
  const stats = logs.reduce((acc, log) => {
    acc.totalAlerts++
    acc.totalRecipients += log.totalRecipients
    acc.successfulDeliveries += log.successfulDeliveries
    acc.failedDeliveries += log.failedDeliveries
    return acc
  }, {
    totalAlerts: 0,
    totalRecipients: 0,
    successfulDeliveries: 0,
    failedDeliveries: 0
  })

  stats.successRate = stats.totalRecipients > 0 
    ? ((stats.successfulDeliveries / stats.totalRecipients) * 100).toFixed(1)
    : 0

  return stats
}

// Get recent SMS logs
export function getRecentSMSLogs(limit = 10) {
  const logs = JSON.parse(localStorage.getItem('sms_alert_logs') || '[]')
  return logs
    .sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt))
    .slice(0, limit)
}

// Validate phone number format
export function validatePhoneNumber(phone) {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/
  return phoneRegex.test(phone.replace(/[\s-]/g, ''))
}

// Add user to SMS subscription
export function subscribeUserToSMS(userId, phoneNumber) {
  // In real app, this would update database
  const user = MOCK_USERS.find(u => u.id === userId)
  if (user) {
    user.phone = phoneNumber
    user.subscribedToSms = true
  }
  return { success: true }
}

// Remove user from SMS subscription
export function unsubscribeUserFromSMS(userId) {
  // In real app, this would update database
  const user = MOCK_USERS.find(u => u.id === userId)
  if (user) {
    user.subscribedToSms = false
  }
  return { success: true }
}

// Get user's SMS subscription status
export function getUserSMSStatus(userId) {
  const user = MOCK_USERS.find(u => u.id === userId)
  return {
    subscribed: user?.subscribedToSms || false,
    phone: user?.phone || null
  }
}
