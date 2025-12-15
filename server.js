const express = require('express');
const twilio = require('twilio');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Configuration
const PORT = process.env.PORT || 3000;
const MAX_CAPACITY = 15;

// In-memory storage (replace with database for production)
let rsvps = [];
let sessions = {}; // Track conversation state per phone number

// Load existing RSVPs if file exists
try {
  const data = fs.readFileSync('./rsvps.json', 'utf8');
  rsvps = JSON.parse(data);
} catch (err) {
  console.log('No existing RSVP data found, starting fresh');
}

// Save RSVPs to file
function saveRsvps() {
  fs.writeFileSync('./rsvps.json', JSON.stringify(rsvps, null, 2));
}

// Get current RSVP count (including +1s)
function getTotalAttendees() {
  return rsvps.reduce((total, rsvp) => {
    return total + 1 + (rsvp.plusOne ? 1 : 0);
  }, 0);
}

// Main webhook endpoint for incoming SMS
app.post('/sms', (req, res) => {
  const twiml = new twilio.twiml.MessagingResponse();
  const incomingMsg = req.body.Body.trim();
  const phoneNumber = req.body.From;

  console.log(`Received from ${phoneNumber}: ${incomingMsg}`);

  // Initialize session if it doesn't exist
  if (!sessions[phoneNumber]) {
    sessions[phoneNumber] = { step: 'initial' };
  }

  const session = sessions[phoneNumber];

  // Check if user already has an RSVP
  const existingRsvp = rsvps.find(r => r.phone === phoneNumber);

  // Handle different conversation steps
  if (session.step === 'initial' && incomingMsg.toUpperCase() === 'BOOK') {
    // Check if already registered
    if (existingRsvp) {
      twiml.message(`You're already registered for Reading Room! 📚\n\nName: ${existingRsvp.name}\nEmail: ${existingRsvp.email}${existingRsvp.plusOne ? `\n+1: ${existingRsvp.plusOneName}` : ''}\n\nSee you there!`);
      res.type('text/xml').send(twiml.toString());
      return;
    }

    // Check capacity
    const currentAttendees = getTotalAttendees();
    if (currentAttendees >= MAX_CAPACITY) {
      twiml.message(`Sorry! Reading Room is at full capacity (${MAX_CAPACITY} spots). 😔\n\nText WAITLIST to join the waitlist.`);
      res.type('text/xml').send(twiml.toString());
      return;
    }

    // Start RSVP process
    session.step = 'awaiting_name';
    session.data = {};
    twiml.message(`Welcome to Reading Room! 📚✨\n\n${MAX_CAPACITY - currentAttendees} spots remaining.\n\nWhat's your name?`);
  } 
  else if (session.step === 'awaiting_name') {
    session.data.name = incomingMsg;
    session.step = 'awaiting_email';
    twiml.message(`Thanks ${incomingMsg}! 🙌\n\nWhat's your email address?`);
  } 
  else if (session.step === 'awaiting_email') {
    // Basic email validation
    if (!incomingMsg.includes('@')) {
      twiml.message(`Hmm, that doesn't look like a valid email. Please try again:`);
    } else {
      session.data.email = incomingMsg.toLowerCase();
      session.step = 'awaiting_plus_one';
      twiml.message(`Got it! 📧\n\nWould you like to bring a +1?\n\nReply YES or NO`);
    }
  } 
  else if (session.step === 'awaiting_plus_one') {
    const response = incomingMsg.toUpperCase();
    
    if (response === 'YES' || response === 'Y') {
      // Check if there's room for a +1
      const currentAttendees = getTotalAttendees();
      if (currentAttendees + 1 >= MAX_CAPACITY) {
        twiml.message(`Unfortunately we only have room for you right now (${MAX_CAPACITY - currentAttendees} spot remaining). You'll be registered solo!`);
        
        // Save RSVP without +1
        const rsvp = {
          phone: phoneNumber,
          name: session.data.name,
          email: session.data.email,
          plusOne: false,
          timestamp: new Date().toISOString()
        };
        rsvps.push(rsvp);
        saveRsvps();
        
        twiml.message(`\n\n✅ You're confirmed for Reading Room!\n\nName: ${rsvp.name}\nEmail: ${rsvp.email}\n\nSee you there! 📚✨`);
        delete sessions[phoneNumber];
      } else {
        session.step = 'awaiting_plus_one_name';
        twiml.message(`Great! What's your +1's name?`);
      }
    } 
    else if (response === 'NO' || response === 'N') {
      // Save RSVP without +1
      const rsvp = {
        phone: phoneNumber,
        name: session.data.name,
        email: session.data.email,
        plusOne: false,
        timestamp: new Date().toISOString()
      };
      rsvps.push(rsvp);
      saveRsvps();
      
      twiml.message(`✅ You're confirmed for Reading Room!\n\nName: ${rsvp.name}\nEmail: ${rsvp.email}\n\nSee you there! 📚✨`);
      delete sessions[phoneNumber];
    } 
    else {
      twiml.message(`Please reply YES or NO for the +1 question:`);
    }
  } 
  else if (session.step === 'awaiting_plus_one_name') {
    session.data.plusOneName = incomingMsg;
    
    // Save complete RSVP with +1
    const rsvp = {
      phone: phoneNumber,
      name: session.data.name,
      email: session.data.email,
      plusOne: true,
      plusOneName: session.data.plusOneName,
      timestamp: new Date().toISOString()
    };
    rsvps.push(rsvp);
    saveRsvps();
    
    twiml.message(`✅ You're both confirmed for Reading Room!\n\nName: ${rsvp.name}\nEmail: ${rsvp.email}\n+1: ${rsvp.plusOneName}\n\nSee you there! 📚✨`);
    delete sessions[phoneNumber];
  } 
  else {
    // Default message for anything else
    twiml.message(`Welcome to Reading Room! 📚\n\nText BOOK to RSVP\nText INFO for details\nText STATUS to check capacity`);
    
    // Handle special commands
    if (incomingMsg.toUpperCase() === 'INFO') {
      twiml.message(`Reading Room is an intimate gathering limited to ${MAX_CAPACITY} guests.\n\nText BOOK to reserve your spot! 📚✨`);
    } else if (incomingMsg.toUpperCase() === 'STATUS') {
      const currentAttendees = getTotalAttendees();
      const spotsLeft = MAX_CAPACITY - currentAttendees;
      twiml.message(`📊 Reading Room Status:\n\n${currentAttendees}/${MAX_CAPACITY} spots filled\n${spotsLeft} spots remaining\n\nText BOOK to RSVP!`);
    }
  }

  res.type('text/xml').send(twiml.toString());
});

// Admin endpoint to view all RSVPs
app.get('/admin/rsvps', (req, res) => {
  const totalAttendees = getTotalAttendees();
  res.json({
    totalAttendees,
    maxCapacity: MAX_CAPACITY,
    spotsRemaining: MAX_CAPACITY - totalAttendees,
    rsvps: rsvps
  });
});

// Admin endpoint to clear all RSVPs (useful for testing)
app.post('/admin/clear', (req, res) => {
  rsvps = [];
  sessions = {};
  saveRsvps();
  res.json({ message: 'All RSVPs cleared' });
});

// Serve dashboard
app.get('/admin/dashboard', (req, res) => {
  res.sendFile(__dirname + '/dashboard.html');
});

// Root route
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Reading Room RSVP</title></head>
      <body style="font-family: sans-serif; padding: 40px; text-align: center;">
        <h1>📚 Reading Room RSVP System</h1>
        <p>Text <strong>BOOK</strong> to your Twilio number to RSVP!</p>
        <p><a href="/admin/dashboard">View Dashboard →</a></p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`📚 Reading Room RSVP system running on port ${PORT}`);
  console.log(`Current RSVPs: ${getTotalAttendees()}/${MAX_CAPACITY}`);
  console.log(`Dashboard: http://localhost:${PORT}/admin/dashboard`);
});
