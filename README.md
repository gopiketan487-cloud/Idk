# 🏆 Discipline Mode

A powerful Progressive Web App (PWA) for building unbreakable discipline and tracking daily habits with style.

## ✨ Features

- **Daily Check-ins** - Track your progress every single day
- **Streak Counter** - See your current and best streaks with visual progress ring
- **Calendar View** - Visual calendar showing completed and missed days
- **Achievement Badges** - Unlock milestones at 7, 30, 100, 365+ days
- **Performance Charts** - Track weekly and monthly performance
- **Urge Mode** - Emergency button with timer and coping strategies
- **Motivational Quotes** - Daily inspiration to keep you going
- **Offline Support** - Works completely offline thanks to Service Workers
- **Installable** - Install as a native app on any device
- **Settings** - Customize notifications, urge timer, and daily goal time
- **Data Persistence** - All data saved locally on your device

## 🚀 Getting Started

### Online Version (Recommended)
1. Visit the hosted version on GitHub Pages or your deployment platform
2. Click "Install" or "Add to Home Screen" in your browser
3. Open the app and start building discipline!

### Local Setup
1. Clone this repository
2. Open `index.html` in your browser
3. For full PWA features, serve with HTTPS or from localhost

## 📱 Installation

### On Desktop
1. Open the app in Chrome, Edge, or other Chromium-based browsers
2. Click the install button in the address bar
3. Click "Install"

### On Mobile
1. Open in Safari, Chrome, or Firefox
2. Tap share icon
3. Select "Add to Home Screen"

## 📊 How It Works

- **Check In**: Click "Check In Today" to mark that day as complete
- **Streaks**: Maintain consecutive check-ins to build your streak
- **Badges**: Unlock achievements at 7, 30, 100, 365+ day milestones
- **Urge Mode**: When tempted, activate Urge Mode for guided coping strategies
- **Settings**: Customize notification timing and urge timer duration

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Beautiful dark theme with animations
- **JavaScript** - Core functionality
- **Service Workers** - Offline support & push notifications
- **Web Storage API** - Local data persistence
- **Notifications API** - Push notifications

## 📁 File Structure

```
.
├── index.html           # Main HTML structure
├── styles.css          # All styling and animations
├── app.js              # Core app logic
├── manifest.json       # PWA manifest
├── service-worker.js   # Offline & notification support
└── README.md           # This file
```

## 🎯 Key Features Explained

### Streak System
- A streak is the number of consecutive days you've checked in
- Your streak resets if you miss a day
- The app tracks your current streak and best streak

### Badges
- 🔥 7 Day: Week Warrior
- 💪 30 Day: Month Master
- 👑 100 Day: Century King
- ⭐ 365 Day: Year Legend
- 🚀 500 Day: Elite Rise
- 🏆 1000 Day: Immortal
- 💎 1500 Day: Legend
- 🌟 2000 Day: Forever

### Urge Mode
Emergency timer with guided coping strategies:
- 🫁 Take 5 Deep Breaths
- 💧 Drink Water
- 💪 Do 10 Push-ups
- 🚶 Take a Walk

## 💾 Data Storage

All data is stored locally in your browser using `localStorage`. No data is sent to any server. You can export/backup by copying the data from developer tools:
- Open DevTools (F12)
- Console: `localStorage.getItem('disciplineData')`

## 🔧 Settings

- **Notifications**: Enable/disable daily reminders
- **Urge Timer**: Set duration (1-60 minutes)
- **Daily Goal Time**: Set preferred check-in time
- **Reset Data**: Clear all progress (irreversible)

## 🌐 Browser Support

- Chrome 51+
- Edge 15+
- Firefox 55+
- Safari 11.3+
- Opera 38+

## ⚙️ Development

To modify the app:

1. Edit `styles.css` for appearance
2. Edit `app.js` for functionality
3. Update `manifest.json` for app metadata
4. Modify `index.html` for structure

## 🔒 Privacy

- All data stored locally on your device
- No tracking or analytics
- No data sent to external servers
- No ads or monetization

## 📞 Support

For issues or suggestions, please open an issue on GitHub.

## 📄 License

MIT License - Feel free to use and modify

---

**Remember: Discipline is not punishment. It's freedom.** 💪

Start your journey to unbreakable discipline today! 🚀
