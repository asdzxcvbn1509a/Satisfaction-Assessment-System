# Satisfaction Assessment System

A modern, responsive web application for collecting customer satisfaction feedback. Users can rate their service experience using visual emoji indicators and submit their evaluation results.

## Features

✨ **Modern UI/UX Design**
- Clean, minimalist interface with smooth animations
- Gradient backgrounds and refined shadows
- Hover effects with visual feedback
- Pop-in animation for success message

📱 **Fully Responsive**
- Mobile-first design approach
- Optimized layouts for desktop, tablet, and mobile devices
- Breakpoints at 600px and 400px for perfect fit on all screens
- Touch-friendly buttons and spacing

♿ **Accessibility First**
- Full keyboard navigation support (Tab, Enter, Space keys)
- ARIA labels and semantic HTML structure
- Screen reader compatible
- High contrast text for readability
- Live region announcements for success state

🎯 **Interactive Ratings**
- Three-level satisfaction scale (Not Satisfied, Indifferent, Very Satisfied)
- Visual emoji indicators
- Click or keyboard selection
- Real-time visual feedback with active state highlighting
- Smooth transitions and scaling effects

💾 **User Feedback Collection**
- Captures selected rating option
- Displays confirmation message with feedback
- Input validation with friendly error messages
- Success animation with heart icon

## Technologies Used

- **HTML5** - Semantic markup with accessibility attributes
- **CSS3** - Advanced features including gradients, flexbox, animations, and media queries
- **JavaScript (Vanilla)** - Event handling, DOM manipulation, and state management

## Project Structure

```
.
├── index.html          # Main HTML file with semantic structure
├── style.css           # Complete styling with responsive design
├── script.js           # JavaScript functionality and interactivity
└── README.md           # This file
```

## Installation & Setup

### Quick Start
1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. No build tools or dependencies required!

### Local Development
```bash
# Simply open the file in your browser
# Or use a simple HTTP server for better results:

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (http-server)
npx http-server

# Then visit: http://localhost:8000
```

## Usage

1. **View the Survey**: The application loads with a question "How satisfied are you with the service?"
2. **Select a Rating**: Click or use keyboard (Tab + Enter/Space) to select one of three options:
   - 😞 Not Satisfied
   - 😐 Indifferent
   - 😊 Very Satisfied
3. **Submit Feedback**: Click the "Submit Evaluation Results" button
4. **View Confirmation**: See a success message with your selected feedback

## Keyboard Navigation

| Key | Action |
|-----|--------|
| `Tab` | Navigate between rating options and button |
| `Enter` | Select rating or submit evaluation |
| `Space` | Select rating option |

## Responsive Design

### Desktop (> 600px)
- Maximum width: 480px container
- 3-column rating layout
- Full-size buttons and images
- Enhanced hover effects

### Tablet (600px - 400px)
- Container padding adjusted for smaller screens
- Responsive image and button sizing
- Full-width button for easier interaction

### Mobile (< 400px)
- Optimized padding and spacing
- Stacked layout where needed
- Touch-optimized button sizes
- Adjusted font sizes for readability

## Accessibility Features

✅ **WCAG Compliant**
- Semantic HTML roles (button, group, status)
- ARIA labels for all interactive elements
- Live region for success message announcement
- Proper focus management
- Keyboard-only navigation support

✅ **Visual Design**
- High contrast text (AAA compliant)
- Clear visual states (hover, active, focus)
- No color-only information
- Sufficient touch target sizes

✅ **Screen Reader Support**
- Descriptive labels for all options
- Status announcements for form submission
- Hidden images marked with aria-hidden when decorative

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Colors
Edit the color values in `style.css`:
- Primary color: `#302d2d` (button background)
- Accent color: `#ffb864` (active state)
- Background: Gradient `#fefaf2` to `#f5f0e8`

### Images
Replace the emoji SVG URLs in `index.html` with custom images:
- Line 15: Not Satisfied emoji
- Line 21: Indifferent emoji
- Line 27: Very Satisfied emoji
- Line 50: Success heart icon

### Text Content
Modify survey question and feedback labels directly in `index.html`:
- Line 12: Main question text
- Lines 16, 22, 28: Rating labels
- Line 35: Button text

## Performance

- ⚡ Zero dependencies - pure HTML/CSS/JavaScript
- 🚀 Lightweight: ~20KB total (uncompressed)
- 📦 Instant loading - no build process required
- 🎨 Hardware-accelerated animations via CSS transforms

## Future Enhancements

- 📊 Data persistence (localStorage or backend API)
- 📈 Analytics dashboard
- 🌐 Multi-language support
- 🎨 Theme customization options
- 📧 Email notifications for feedback
- 📱 Progressive Web App (PWA) features

## License

This project is open source and available for educational and commercial use.

## Contributing

Feel free to fork, modify, and improve this project. Some areas for contribution:
- Additional rating options (5-star, 10-point scale)
- Backend integration
- Feedback collection API
- Multi-language support
- Additional themes

## Support

For questions or issues, please create an issue in the repository.

---

**Created**: 2026 | **Last Updated**: May 9, 2026
