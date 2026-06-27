# 🌍 World Clock - Multi Timezone Digital Clock

A beautiful, interactive web application that displays the current time across multiple time zones around the world.

## ✨ Features

- **Real-time Clock Updates**: Displays current time that updates every second
- **Multiple Timezones**: Add and remove timezones on the fly
- **Quick Presets**: One-click buttons for popular world timezones
- **Custom Timezone Support**: Add any valid IANA timezone
- **Local Storage**: Your timezone selections are saved and persist between sessions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatically adapts to your system's color scheme
- **Beautiful UI**: Modern gradient design with smooth animations
- **UTC Offset Display**: Shows the UTC offset for each timezone

## 🚀 How to Use

1. **Open the Application**: Open `index.html` in your web browser
2. **Add a Timezone**: 
   - Click on a preset timezone button (e.g., "New York (EST)")
   - OR enter a custom timezone in the input field and click "Add Timezone"
   - OR press Enter after typing the timezone name
3. **View Current Times**: See all clock cards updating in real-time
4. **Remove a Timezone**: Hover over a clock card and click the × button
5. **Clear All**: Click "Clear All" to remove all timezones at once

## 📍 Supported Timezones

The application supports all IANA timezone identifiers. Some popular ones include:

### Americas
- `America/New_York` - Eastern Time
- `America/Chicago` - Central Time
- `America/Denver` - Mountain Time
- `America/Los_Angeles` - Pacific Time
- `America/Mexico_City` - Mexico City
- `America/Toronto` - Toronto
- `America/Sao_Paulo` - São Paulo

### Europe
- `Europe/London` - London
- `Europe/Paris` - Paris
- `Europe/Berlin` - Berlin
- `Europe/Moscow` - Moscow
- `Europe/Istanbul` - Istanbul

### Asia
- `Asia/Tokyo` - Tokyo
- `Asia/Shanghai` - Shanghai
- `Asia/Hong_Kong` - Hong Kong
- `Asia/Singapore` - Singapore
- `Asia/Bangkok` - Bangkok
- `Asia/Kolkata` - India Standard Time
- `Asia/Dubai` - Dubai
- `Asia/Seoul` - Seoul

### Australia
- `Australia/Sydney` - Sydney
- `Australia/Melbourne` - Melbourne
- `Australia/Perth` - Perth
- `Australia/Brisbane` - Brisbane

### Africa
- `Africa/Cairo` - Cairo
- `Africa/Johannesburg` - Johannesburg
- `Africa/Lagos` - Lagos

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (Vanilla)**: No dependencies required
- **Intl API**: Built-in browser timezone support
- **LocalStorage**: Client-side data persistence

### File Structure
```
.
├── index.html      # HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # Clock logic and interactivity
└── README.md       # This file
```

## 📱 Features Breakdown

### Clock Card Display
Each timezone shows:
- **Timezone Name**: Full IANA timezone identifier
- **UTC Offset**: Current UTC offset for that timezone
- **Current Time**: HH:MM:SS format in 24-hour mode
- **Current Date**: MM/DD/YYYY format
- **Remove Button**: Hover to see × button for removing

### Input Methods
- **Text Input**: Type timezone name and click "Add Timezone" or press Enter
- **Preset Buttons**: Quick-add popular world timezones
- **Validation**: Only valid IANA timezones are accepted

### Persistent Storage
- Timezone selections are automatically saved to browser's localStorage
- Selections persist across browser sessions
- Can be cleared with "Clear All" button

## 🎨 Design Features

- **Gradient Background**: Purple-blue gradient for modern look
- **Glass-morphism**: Semi-transparent cards with layered effects
- **Smooth Animations**: Slide-in effects and hover transitions
- **Color Feedback**: Visual notifications for user actions
- **Responsive Grid**: Automatically adjusts to screen size
- **Dark Mode**: System preference detection and support

## 📦 Installation

1. Clone or download this repository
2. No installation or build process required
3. Open `index.html` directly in any modern web browser

## 🌐 Browser Support

Works on all modern browsers:
- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Use Cases

- **Global Teams**: Track meeting times across offices
- **Travel Planning**: Compare times before booking
- **International Business**: Monitor business hours worldwide
- **Freelancers**: Coordinate with clients in different zones
- **Students**: Check when lectures happen in different zones

## 🔧 Customization

### Adding More Preset Buttons
Edit the preset buttons in `index.html`:
```html
<button class="preset-btn" data-timezone="Your/Timezone">Display Name</button>
```

### Changing Colors
Modify the gradient colors in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Update Interval
Change the update frequency in `script.js` (default: 1000ms):
```javascript
this.updateInterval = setInterval(() => {
    this.updateClocks();
}, 1000); // Change 1000 to desired milliseconds
```

## 📝 Notes

- The application uses the browser's built-in Intl API for timezone support
- Daylight Saving Time adjustments are handled automatically
- No external APIs or dependencies are required
- All processing happens client-side

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project. Some ideas for improvements:
- Add analog clock display
- Support for 12-hour time format toggle
- Export timezone schedules
- Add timezone search with autocomplete
- Create timezone comparison tool

---

**Enjoy your World Clock! ⏰🌍**