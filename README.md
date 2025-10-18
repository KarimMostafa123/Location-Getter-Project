# 📍 Accurate Location Tracker Website

A modern web application that uses the browser's Geolocation API to accurately track visitor locations (with their permission). **100x more accurate than IP-based location services!**

## ✨ Features

- **High Accuracy**: Uses GPS/device location, not IP addresses (±5-50 meters vs ±500-5000 meters)
- **Custom Tracking Links**: Generate unique links for each recipient
- **Custom Messages**: Personalize the location request message
- **Real-time Dashboard**: See all captured locations with coordinates and accuracy
- **Google Maps Integration**: View exact locations directly on Google Maps
- **Privacy Focused**: Transparent location request with user permission required
- **Mobile Optimized**: Works perfectly on smartphones and tablets with GPS
- **Backend Included**: Node.js/Express server that works across devices
- **Easy Deployment**: Works locally, on network, or deploy online

## 🚀 Quick Start (3 Options)

### ⚡ Option 1: Local Network Only (Same WiFi)

**Fastest setup - works only on your WiFi network**

1. **Double-click `start-server.bat`** (or run `node server.js`)

2. **On YOUR computer**, open: http://localhost:3000

3. **On other devices** (same WiFi), open: http://192.168.100.211:3000

4. **Create and share tracking links!**

✅ Pros: Super easy, instant
❌ Cons: Only works on same WiFi

---

### 🌍 Option 2: Worldwide Access with ngrok (RECOMMENDED)

**Works from anywhere in the world with HTTPS!**

1. **Start your server**: 
   ```powershell
   node server.js
   ```

2. **Download and run ngrok**:
   ```powershell
   ngrok http 3000
   ```

3. **Copy your public URL**: `https://abc123.ngrok.io`

4. **Share this URL** - works from anywhere!

📖 See `NGROK-SETUP.md` for detailed setup instructions

✅ Pros: Works anywhere, HTTPS enabled, best for GPS
❌ Cons: URL changes each restart (free tier)

---

### 🚀 Option 3: Deploy Online (Permanent)

**For a permanent solution that's always online**

Deploy to **Render.com** (FREE):
1. Push code to GitHub
2. Connect to Render.com
3. Deploy in 1 click
4. Get permanent HTTPS URL

📖 See `DEPLOYMENT.md` for step-by-step guide

✅ Pros: Permanent URL, always online, professional
❌ Cons: Takes 10-15 minutes to setup

## 📱 How It Works

1. **You open the admin dashboard** at your server URL
2. **Create a tracking link** with optional custom message
3. **Send the link** to target person (via SMS, WhatsApp, email, etc.)
4. **They click the link** and see a location request page
5. **They click "Share My Location"** - browser asks permission
6. **They grant permission** - GPS location is captured (accurate!)
7. **Location is saved** to server with coordinates and accuracy
8. **You view their location** in dashboard with Google Maps link

**Key Point**: They must actively click and grant permission - no silent tracking!

## 🔒 Privacy & Permissions

- **User Consent Required**: The browser ALWAYS asks for permission
- **No Silent Tracking**: Users must click "Share My Location"
- **Transparent Process**: Clear messaging about what's happening
- **One-Time Request**: Location is captured once when shared

## 📊 Location Data Captured

- Latitude & Longitude (high precision)
- Accuracy radius (in meters)
- Altitude (if available)
- Timestamp
- Additional metadata (heading, speed if available)

## 🛠️ Technical Details

### Backend (Included!)
- **Node.js + Express** server
- **File-based storage** (locations.json)
- **RESTful API** for creating links and storing locations
- **Easy to upgrade** to MongoDB/PostgreSQL if needed

### Frontend
- **Vanilla JavaScript** - no frameworks needed
- **Responsive design** - works on all devices
- **Modern UI** - gradient design with smooth animations

### Files Structure
```
├── server.js              # Backend server
├── index.html             # Admin dashboard
├── track.html             # Visitor tracking page
├── admin-server.js        # Admin JavaScript
├── track-server.js        # Tracking JavaScript
├── styles.css             # Styling
├── locations.json         # Data storage (auto-created)
├── start-server.bat       # Easy start script
├── NGROK-SETUP.md        # ngrok guide
├── DEPLOYMENT.md         # Deployment guide
└── README.md             # This file
```

## 🌐 Deployment Options

### GitHub Pages (Free):
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in repository settings
4. Access via `https://username.github.io/repo-name`

### Netlify (Free):
1. Create account at netlify.com
2. Drag and drop your folder
3. Get instant URL

### Vercel (Free):
1. Create account at vercel.com
2. Import your project
3. Deploy instantly

## 💡 Use Cases

- Track delivery confirmations
- Event attendance verification
- Field service check-ins
- Location-based surveys
- Emergency location sharing
- Meeting point coordination

## ⚠️ Important Notes

1. **HTTPS Required**: Geolocation API only works on HTTPS (except localhost)
2. **Mobile Works Best**: Smartphones have GPS, desktops might use WiFi triangulation
3. **Permission Can Be Revoked**: Users can deny or revoke location access
4. **Accuracy Varies**: Typically 5-50 meters with GPS, 100-1000m with WiFi/IP
5. **Legal Compliance**: Ensure you comply with local privacy laws (GDPR, etc.)

## 🔧 Customization

### Change Colors:
Edit `styles.css` - look for gradient colors:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Fields:
Edit the forms in `index.html` and update the JavaScript accordingly.

### Add Database:
Replace localStorage with API calls to your backend.

## 📞 Support

For issues or questions:
- Check browser console for errors
- Ensure HTTPS is enabled (for deployment)
- Verify location permissions are enabled
- Test on mobile devices for best results

## 📄 License

Free to use and modify for personal or commercial projects.

---

**Made with ❤️ for accurate location tracking**
