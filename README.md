# Reading Room SMS RSVP System

A text-based RSVP system for your Reading Room event. Guests text "BOOK" to a real phone number to reserve their spot.

## Features

- ✅ Real phone number (via Twilio)
- ✅ Keyword-based activation ("BOOK")
- ✅ Maximum capacity tracking (15 spots)
- ✅ Collects name, email, +1 preference
- ✅ Automated conversation flow
- ✅ Prevents double bookings
- ✅ Admin dashboard to view RSVPs

## Setup Instructions

### 1. Get a Twilio Phone Number

1. Sign up for Twilio at https://www.twilio.com/try-twilio
   - You'll get a free trial with $15 credit
   - Enough for ~500 messages

2. Get a phone number:
   - Go to Phone Numbers → Manage → Buy a number
   - Choose a number with SMS capabilities
   - Cost: ~$1-2/month

### 2. Install Dependencies

```bash
npm install
```

### 3. Deploy Your Server

**Option A: Local Development (with ngrok)**

1. Install ngrok: https://ngrok.com/download
2. Start your server:
   ```bash
   npm start
   ```
3. In a new terminal, run:
   ```bash
   ngrok http 3000
   ```
4. Copy the https URL (e.g., `https://abc123.ngrok.io`)

**Option B: Deploy to Production (Recommended)**

Deploy to a free hosting service:

- **Render**: https://render.com (easiest, free tier)
- **Railway**: https://railway.app (also free tier)
- **Heroku**: (paid after free tier ends)

For Render:
1. Push this code to GitHub
2. Connect GitHub to Render
3. Deploy as a Web Service
4. Copy your deployed URL

### 4. Configure Twilio Webhook

1. Go to Twilio Console → Phone Numbers → Manage → Active numbers
2. Click your phone number
3. Scroll to "Messaging Configuration"
4. Under "A MESSAGE COMES IN":
   - Select "Webhook"
   - Enter: `https://your-url.com/sms` (or ngrok URL)
   - Method: HTTP POST
5. Save

### 5. Test It!

Text "BOOK" to your Twilio number and follow the conversation!

## Conversation Flow

```
User: BOOK
Bot: Welcome to Reading Room! 📚✨
     
     15 spots remaining.
     
     What's your name?

User: Sophia
Bot: Thanks Sophia! 🙌
     
     What's your email address?

User: sophia@email.com
Bot: Got it! 📧
     
     Would you like to bring a +1?
     
     Reply YES or NO

User: YES
Bot: Great! What's your +1's name?

User: Anthony
Bot: ✅ You're both confirmed for Reading Room!
     
     Name: Sophia
     Email: sophia@email.com
     +1: Anthony
     
     See you there! 📚✨
```

## Additional Commands

Guests can also text:
- **STATUS** - Check how many spots remain
- **INFO** - Get event information
- **BOOK** (again) - See their existing RSVP

## Admin Endpoints

View all RSVPs:
```
GET https://your-url.com/admin/rsvps
```

Clear all RSVPs (for testing):
```
POST https://your-url.com/admin/clear
```

## Data Storage

RSVPs are stored in `rsvps.json` in the following format:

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

## Customization

Edit `server.js` to customize:

- `MAX_CAPACITY` (line 11) - Change from 15 to any number
- Messages - Edit the text responses throughout
- Event name - Change "Reading Room" references

## Upgrading

For a production event, consider:
- Replacing JSON file storage with PostgreSQL or MongoDB
- Adding authentication to admin endpoints
- Setting up automated reminders before the event
- Adding a cancellation flow
- Creating a web dashboard for real-time RSVP monitoring

## Costs

- Twilio phone number: ~$1-2/month
- SMS in US/Canada: $0.0079 per message
- For 15 RSVPs with +1s: ~30 messages total = $0.24
- Hosting: Free tier on Render/Railway

## Troubleshooting

**Messages not working?**
- Check Twilio webhook URL is correct
- Check server logs for errors
- Verify your server is publicly accessible

**Capacity not updating?**
- Server restarts reset in-memory sessions but persist RSVP data
- Check `rsvps.json` file exists and is readable

**Need to reset for testing?**
- POST to `/admin/clear` or delete `rsvps.json`

## Support

The system handles:
- ✅ Double booking prevention
- ✅ Capacity management
- ✅ Mid-conversation drop-offs (can resume)
- ✅ Invalid inputs (re-prompts)
- ✅ Case-insensitive commands

---

Let me know if you need help with deployment or customization!
