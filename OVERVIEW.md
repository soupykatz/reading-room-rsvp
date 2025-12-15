# Reading Room SMS RSVP System - Overview

A complete, production-ready SMS RSVP system that lets guests text "BOOK" to a real phone number to reserve their spot for your Reading Room event.

## 📦 What's Included

### Core Files
- **server.js** - Main application with SMS handling logic
- **package.json** - Dependencies and scripts
- **dashboard.html** - Beautiful web interface to view RSVPs

### Documentation
- **README.md** - Complete setup instructions
- **DEPLOY.md** - Quick deployment guide (Render)
- **test.js** - Local testing script

## ✨ Features

### For Guests
- Text "BOOK" to instantly start RSVP
- Natural conversation flow
- Automatic capacity checking
- +1 support with name collection
- Duplicate booking prevention
- Additional commands: STATUS, INFO

### For You (Admin)
- Real-time dashboard at `/admin/dashboard`
- Capacity tracking with progress bar
- Guest list with timestamps
- Email collection for follow-ups
- JSON data export at `/admin/rsvps`

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Test locally**
   ```bash
   npm start
   # In another terminal:
   npm test
   ```

3. **Deploy to Render** (see DEPLOY.md)
   - Push to GitHub
   - Connect to Render
   - Deploy (2 minutes)

4. **Set up Twilio**
   - Get a phone number (~$1-2/month)
   - Point webhook to your server
   - Text "BOOK" to test!

## 💬 Conversation Example

```
Guest: BOOK
Bot: Welcome to Reading Room! 📚✨
     15 spots remaining.
     What's your name?

Guest: Sophia
Bot: Thanks Sophia! 🙌
     What's your email address?

Guest: sophia@email.com
Bot: Got it! 📧
     Would you like to bring a +1?
     Reply YES or NO

Guest: YES
Bot: Great! What's your +1's name?

Guest: Anthony
Bot: ✅ You're both confirmed for Reading Room!
     Name: Sophia
     Email: sophia@email.com
     +1: Anthony
     See you there! 📚✨
```

## 💰 Total Cost

### Testing Phase (Free)
- Twilio trial: $15 credit (free)
- Render: Free tier
- Total: $0

### Production Event
- Twilio number: $1-2/month
- SMS messages: ~$0.30 (for 15 RSVPs with conversations)
- Render hosting: Free or $7/month (for reliability)
- **Total: $2-3** (free hosting) or **$9-10** (paid hosting)

## 🎯 Perfect For

- Intimate gatherings (15-50 people)
- Book clubs, reading groups
- Art exhibitions, gallery openings
- Private dinners, tastings
- Workshop registrations
- Any event needing simple, frictionless RSVPs

## 🔧 Customization

All easily customizable in `server.js`:
- Maximum capacity (line 11)
- Event name throughout messages
- Message copy and tone
- Conversation flow

## 📊 Data Management

RSVPs are stored in `rsvps.json`:
```json
{
  "phone": "+1234567890",
  "name": "Sophia",
  "email": "sophia@email.com",
  "plusOne": true,
  "plusOneName": "Anthony",
  "timestamp": "2025-12-15T..."
}
```

Export anytime via: `GET /admin/rsvps`

## 🛡️ Built-in Protections

- Duplicate booking prevention
- Capacity overflow protection
- Email validation
- Session management (handles drop-offs)
- Case-insensitive commands
- Graceful error handling

## 📱 Supported Commands

- **BOOK** - Start RSVP process
- **STATUS** - Check remaining capacity
- **INFO** - Get event information
- Sending "BOOK" again shows existing RSVP

## 🧪 Testing

Run automated tests before your event:
```bash
npm test full      # Test complete flow
npm test duplicate # Test duplicate prevention
npm test capacity  # Test capacity check
npm test email     # Test email validation
npm test all       # Run all tests
```

## 🎨 Dashboard Features

- Real-time capacity tracking
- Progress bar visualization
- Complete guest list
- Timestamp tracking
- Auto-refresh every 30 seconds
- Mobile responsive

## 🚨 Pre-Event Checklist

- [ ] Deploy to Render (or hosting of choice)
- [ ] Set up Twilio number and webhook
- [ ] Test full RSVP flow 2-3 times
- [ ] Send yourself a test the day before
- [ ] Bookmark dashboard URL
- [ ] (Optional) Upgrade to paid Render tier for instant responses

## 💡 Pro Tips

1. **Marketing**: Share the number on Instagram stories, posts, emails
2. **Exclusivity**: The 15-person cap creates natural scarcity
3. **Follow-ups**: Export email list for event reminders
4. **After-party**: Can increase capacity mid-event by editing `MAX_CAPACITY`
5. **Future events**: Just clear RSVPs and reuse!

## 🆘 Troubleshooting

**Messages not working?**
- Check Twilio webhook URL
- Verify server is accessible
- Check server logs

**Need to test without SMS?**
- Use `npm test` commands
- Or use Postman to POST to `/sms`

**Want to reset?**
- POST to `/admin/clear`
- Or delete `rsvps.json`

## 📈 Future Enhancements

Consider adding:
- Database (PostgreSQL/MongoDB) for scale
- Automated event reminders
- Waitlist functionality
- Cancellation flow
- Multi-event support
- Authentication for admin endpoints
- SMS notifications for hosts

---

## 🎉 You're Ready!

This system is production-ready as-is. Deploy, test, and start collecting RSVPs for Reading Room!

Questions? Check README.md for detailed setup or DEPLOY.md for hosting.
