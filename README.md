# Portfolio Website - Mahmoud Gamiel

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases professional web development skills with a clean, dark-themed design.

![Portfolio Preview](img/home.png)

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean dark theme with vibrant accent colors
- **Smooth Animations**: Subtle hover effects and transitions for enhanced user experience
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Contact Form**: Integrated form for visitor inquiries
- **Social Media Links**: Easy access to professional social profiles
- **Downloadable Resume**: Quick access to CV/resume download

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Stylesheet with responsive design
├── js/
│   └── main.js         # JavaScript for interactivity
├── img/                # Image assets
│   ├── logo_icon.png
│   ├── home.png
│   ├── about.jpg
│   └── project*.jpg
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (optional, for customization)

### Installation

1. **Clone or download** this repository
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Open the project**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```

3. **View the website**
   - Navigate to `http://localhost:8000` in your browser

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
  --main-color: #c9f31d;      /* Primary accent color */
  --text-color: #8a8a8a;       /* Secondary text color */
  --bg-color: #1f1f1f;         /* Background color */
  --white-color: #fff;         /* White color */
  --black-color: #070707;      /* Black color */
  --border-color: rgba(255, 255, 255, 0.1); /* Border color */
}
```

### Updating Content

1. **Personal Information**: Edit the text content in `index.html`
2. **Images**: Replace images in the `img/` folder with your own
3. **Social Links**: Update the social media URLs in the contact section
4. **Projects**: Modify project cards in the projects section
5. **Contact Form**: Update the form action URL in `index.html`

### Modifying Sections

- **Hero Section**: Update introduction text and call-to-action buttons
- **About Section**: Customize your bio and skills list
- **Services Section**: Add or remove service cards
- **Projects Section**: Showcase your portfolio projects
- **Contact Section**: Update contact information and social links

## 🔧 Technical Details

### Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Styling with Flexbox, Grid, and animations
- **JavaScript (ES6+)**: Interactive features and DOM manipulation
- **Font Awesome**: Icon library for social media and UI icons
- **Google Fonts**: DM Sans and Inter font families

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Optimizations

- **Debounced scroll events**: Reduces performance impact of scroll listeners
- **Passive event listeners**: Improves scroll performance
- **CSS transforms**: Hardware-accelerated animations
- **Optimized media queries**: Efficient responsive breakpoints
- **Minimal JavaScript**: Lightweight, vanilla JS implementation

## 📱 Responsive Breakpoints

| Device Type | Screen Width |
|------------|--------------|
| Desktop    | > 1100px     |
| Tablet     | 768px - 1100px |
| Mobile     | < 768px      |
| Small Mobile | < 500px    |

## 🛠️ Development

### Code Quality

The codebase follows best practices:

- **Semantic HTML**: Proper use of HTML5 semantic elements
- **BEM-like CSS naming**: Organized and maintainable stylesheets
- **Clean JavaScript**: Well-commented, readable code
- **Accessibility**: Keyboard navigation and screen reader support

### Future Enhancements

- [ ] Add dark/light mode toggle
- [ ] Implement project filtering
- [ ] Add testimonials section
- [ ] Integrate analytics
- [ ] Add blog section
- [ ] Implement lazy loading for images

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Mahmoud Gamiel**

- GitHub: [@MahmoudGamal123](https://github.com/MahmoudGamal123/)
- LinkedIn: [mahmoudGaamal](https://www.linkedin.com/in/mahmoudGaamal)
- Email: gemigamal123@gmail.com
- Phone: +20 109 965 7483

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📞 Contact

For inquiries or collaboration opportunities, please reach out through:

- **Email**: gemigamal123@gmail.com
- **LinkedIn**: [mahmoudGaamal](https://www.linkedin.com/in/mahmoudGaamal)
- **GitHub**: [MahmoudGamal123](https://github.com/MahmoudGamal123/)

---

Made with ❤️ by Mahmoud Gamiel
