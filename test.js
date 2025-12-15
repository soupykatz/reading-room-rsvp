// Test script to simulate SMS conversations locally
// Run with: node test.js

const axios = require('axios');

const BASE_URL = 'http://localhost:3000';
const TEST_PHONE = '+15555551234';

async function sendMessage(message, phone = TEST_PHONE) {
  try {
    const response = await axios.post(`${BASE_URL}/sms`, new URLSearchParams({
      Body: message,
      From: phone
    }), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    
    // Parse Twilio XML response
    const match = response.data.match(/<Message>(.*?)<\/Message>/s);
    if (match) {
      console.log(`\n📱 Bot: ${match[1].trim()}\n`);
    }
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

async function testFullFlow() {
  console.log('🧪 Starting RSVP test flow...\n');
  console.log('=' .repeat(60));
  
  // Test 1: Initial BOOK
  console.log('\n📤 User: BOOK');
  await sendMessage('BOOK');
  await sleep(1000);
  
  // Test 2: Provide name
  console.log('📤 User: Sophia');
  await sendMessage('Sophia');
  await sleep(1000);
  
  // Test 3: Provide email
  console.log('📤 User: sophia@email.com');
  await sendMessage('sophia@email.com');
  await sleep(1000);
  
  // Test 4: Yes to +1
  console.log('📤 User: YES');
  await sendMessage('YES');
  await sleep(1000);
  
  // Test 5: +1 name
  console.log('📤 User: Anthony');
  await sendMessage('Anthony');
  await sleep(1000);
  
  console.log('\n' + '=' .repeat(60));
  console.log('✅ Test complete! Check the dashboard to see the RSVP.\n');
}

async function testDuplicateBooking() {
  console.log('\n🧪 Testing duplicate booking prevention...\n');
  console.log('=' .repeat(60));
  
  console.log('\n📤 User: BOOK');
  await sendMessage('BOOK');
  
  console.log('\n' + '=' .repeat(60));
  console.log('✅ Should see existing RSVP details\n');
}

async function testCapacityCheck() {
  console.log('\n🧪 Testing capacity check...\n');
  console.log('=' .repeat(60));
  
  console.log('\n📤 User: STATUS');
  await sendMessage('STATUS', '+15555559999');
  
  console.log('\n' + '=' .repeat(60));
  console.log('✅ Should see current capacity\n');
}

async function testInvalidEmail() {
  console.log('\n🧪 Testing invalid email validation...\n');
  console.log('=' .repeat(60));
  
  const phone = '+15555552222';
  
  console.log('\n📤 User: BOOK');
  await sendMessage('BOOK', phone);
  await sleep(1000);
  
  console.log('📤 User: Test User');
  await sendMessage('Test User', phone);
  await sleep(1000);
  
  console.log('📤 User: notanemail');
  await sendMessage('notanemail', phone);
  await sleep(1000);
  
  console.log('📤 User: test@email.com');
  await sendMessage('test@email.com', phone);
  await sleep(1000);
  
  console.log('📤 User: NO');
  await sendMessage('NO', phone);
  
  console.log('\n' + '=' .repeat(60));
  console.log('✅ Should see email validation in action\n');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Main menu
const args = process.argv.slice(2);
const command = args[0] || 'full';

(async () => {
  console.log('\n📚 Reading Room RSVP Test Suite\n');
  
  // Check if server is running
  try {
    await axios.get(BASE_URL);
  } catch (error) {
    console.error('❌ Server is not running!');
    console.error('   Start it with: npm start\n');
    process.exit(1);
  }
  
  switch(command) {
    case 'full':
      await testFullFlow();
      break;
    case 'duplicate':
      await testDuplicateBooking();
      break;
    case 'capacity':
      await testCapacityCheck();
      break;
    case 'email':
      await testInvalidEmail();
      break;
    case 'all':
      await testFullFlow();
      await sleep(2000);
      await testDuplicateBooking();
      await sleep(2000);
      await testCapacityCheck();
      break;
    default:
      console.log('Available test commands:');
      console.log('  node test.js full      - Test complete RSVP flow');
      console.log('  node test.js duplicate - Test duplicate booking prevention');
      console.log('  node test.js capacity  - Test capacity check');
      console.log('  node test.js email     - Test email validation');
      console.log('  node test.js all       - Run all tests');
      console.log('\n');
  }
})();
