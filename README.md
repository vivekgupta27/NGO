# NGO Website

A modern, responsive React website for a non-governmental organization (NGO) with a focus on community service and volunteer engagement.

## Features

### 🏠 Home Page
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **Features Section**: Showcasing key programs (Healthcare, Education, Food Security)
- **Impact Statistics**: Visual representation of the organization's achievements
- **Call-to-Action**: Encouraging visitors to get involved

### 📝 Volunteer Form
- **Comprehensive Registration**: Collects detailed volunteer information
- **Form Validation**: Real-time validation with error messages
- **Custom Checkboxes**: Beautiful custom-styled interest selection
- **Success Message**: Confirmation page after successful submission
- **Responsive Design**: Works perfectly on all device sizes

### ℹ️ About Us Section
- **Mission & Vision**: Clear organizational goals and aspirations
- **Core Values**: Six fundamental principles that guide the organization
- **Timeline**: Interactive history of the organization's journey
- **Leadership Team**: Meet the key team members
- **Call-to-Action**: Multiple ways to get involved

### 🎨 Design Features
- **Modern UI**: Clean, professional design with smooth animations
- **Responsive Layout**: Optimized for desktop, tablet, and mobile
- **Accessibility**: Proper semantic HTML and keyboard navigation
- **Performance**: Fast loading with optimized components
- **Cross-browser**: Compatible with all modern browsers

## Technology Stack

- **React 18**: Latest version with hooks and modern features
- **React Router**: Client-side routing for smooth navigation
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Responsive Design**: Mobile-first approach with breakpoints
- **Form Validation**: Client-side validation with error handling

## Installation

1. **Clone the repository** (if using git):
   ```bash
   git clone <repository-url>
   cd ngo-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Responsive navigation
│   ├── Navbar.css
│   ├── Home.js            # Home page component
│   ├── Home.css
│   ├── VolunteerForm.js   # Volunteer registration form
│   ├── VolunteerForm.css
│   ├── About.js           # About us page
│   ├── About.css
│   ├── Footer.js          # Site footer
│   └── Footer.css
├── App.js                 # Main app component with routing
├── index.js               # App entry point
├── index.css              # Global styles
└── package.json           # Dependencies and scripts
```

## Customization

### Colors
The website uses CSS custom properties for easy color customization. Edit the variables in `src/index.css`:

```css
:root {
  --primary-color: #2c5aa0;
  --secondary-color: #4a90e2;
  --accent-color: #f39c12;
  /* ... other variables */
}
```

### Content
- Update text content in the respective component files
- Replace placeholder images with actual NGO photos
- Modify contact information in the Footer component
- Update volunteer form fields as needed

### Styling
- All components have their own CSS files for modular styling
- Global styles are in `src/index.css`
- Responsive breakpoints are defined for mobile, tablet, and desktop

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size
- Lazy loading ready (can be implemented)
- Efficient re-renders with React hooks
- Minimal external dependencies

## Future Enhancements

- **Backend Integration**: Connect form submissions to a real backend
- **Image Optimization**: Add proper image handling and optimization
- **SEO Optimization**: Add meta tags and structured data
- **Analytics**: Integrate Google Analytics or similar
- **Blog Section**: Add a news/blog section
- **Donation System**: Implement online donation functionality
- **Multi-language**: Add internationalization support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please contact the development team or create an issue in the repository. 