# Quick Deploy to Render (Free)

## Step 1: Push to GitHub

1. Create a new repository on GitHub
2. In your terminal:
```bash
git init
git add .
git commit -m "Initial commit: Reading Room RSVP system"
git remote add origin https://github.com/YOUR_USERNAME/reading-room-rsvp.git
git push -u origin main
```

## Step 2: Deploy on Render

1. Go to https://render.com and sign up (use your GitHub account)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: reading-room-rsvp
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
5. Click "Create Web Service"

Wait 2-3 minutes for deployment. You'll get a URL like:
`https://reading-room-rsvp.onrender.com`

## Step 3: Get Your Twilio Number

1. Sign up at https://www.twilio.com/try-twilio
2. Go to Phone Numbers → Buy a Number
3. Choose a number with SMS capabilities (~$1-2/month)

## Step 4: Connect Twilio to Your Server

1. In Twilio Console → Phone Numbers → Active Numbers
2. Click your phone number
3. Under "Messaging Configuration" → "A MESSAGE COMES IN":
   - Webhook: `https://reading-room-rsvp.onrender.com/sms`
   - Method: HTTP POST
4. Save

## Step 5: Test!

Text "BOOK" to your Twilio number!

## View Your Dashboard

Visit: `https://reading-room-rsvp.onrender.com/admin/dashboard`

---

## Important Notes

⚠️ **Free tier limitations:**
- Render free tier spins down after 15 mins of inactivity
- First request after inactivity takes ~30 seconds to wake up
- For the event, upgrade to paid ($7/month) for instant responses

💡 **Before your event:**
- Test the full flow 2-3 times
- Send a test message 30 mins before event to wake up the server
- Or upgrade to Render paid tier for $7/month (no spin down)

## Costs Summary

- Twilio number: $1-2/month
- SMS messages: $0.0079 each (~$0.30 for 15 RSVPs)
- Render hosting: Free (or $7/month for instant responses)

**Total for event: ~$2-3** (free tier) or **~$9-10** (paid tier for reliability)
