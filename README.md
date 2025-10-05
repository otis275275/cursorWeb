# Team Website

A modern, responsive team introduction website built with HTML, CSS, and JavaScript.

## Features

- **Modern Design**: Clean, professional UI with smooth animations and hover effects
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Team Overview**: Main page with group photo and team member cards
- **Individual Profiles**: Detailed pages for each team member with comprehensive information
- **Smooth Navigation**: Animated scrolling and intuitive user experience
- **Interactive Elements**: Hover effects, animations, and dynamic content loading

## Structure

```
team-website/
├── index.html              # Main team page
├── member-detail.html       # Individual member detail page
├── styles.css              # Main stylesheet
├── member-detail.css       # Detail page specific styles
├── script.js               # Main page JavaScript
├── member-detail.js        # Detail page JavaScript
├── images/                 # Image assets
│   ├── placeholder.jpg     # Default placeholder image
│   ├── team-group.jpg      # Group photo (add your own)
│   ├── sarah.jpg          # Individual photos (add your own)
│   ├── michael.jpg
│   ├── emily.jpg
│   ├── david.jpg
│   ├── lisa.jpg
│   └── james.jpg
└── README.md              # This file
```

## Getting Started

1. **Add Your Images**:
   - Replace `images/team-group.jpg` with your actual team group photo
   - Replace individual member photos (sarah.jpg, michael.jpg, etc.) with actual photos
   - Images should be high quality (recommended: 400x400px for member photos, 800x500px for group photo)

2. **Customize Team Data**:
   - Edit the `teamMembers` array in `script.js` to match your actual team
   - Update member information in `member-detail.js` as well
   - Modify contact information, skills, projects, and achievements

3. **Customize Branding**:
   - Change "TeamHub" to your organization name in both HTML files
   - Update colors in CSS files to match your brand
   - Modify the hero section content to reflect your team's mission

4. **Launch**:
   - Simply open `index.html` in a web browser
   - For production, upload all files to your web server

## Customization

### Colors
The main brand colors can be changed in the CSS files:
- Primary blue: `#2563eb`
- Secondary purple: `#7c3aed`
- Background gray: `#f8fafc`

### Content
Update the following sections in `index.html`:
- Hero section title and subtitle
- About section content
- Statistics in the about section
- Footer information

### Team Members
Each team member object should include:
```javascript
{
    id: 1,
    name: "Member Name",
    role: "Job Title",
    photo: "images/photo.jpg",
    bio: "Short bio...",
    skills: ["Skill1", "Skill2", "Skill3"],
    email: "email@company.com",
    linkedin: "https://linkedin.com/in/username",
    github: "https://github.com/username",
    experience: "X years",
    location: "City, State",
    education: "Degree, University",
    projects: ["Project description..."],
    achievements: ["Achievement description..."]
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Typography (Inter font family)

## Performance Features

- Optimized images with lazy loading
- Smooth CSS animations
- Efficient JavaScript with event delegation
- Responsive design for all screen sizes
- Fast loading with minimal dependencies

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please contact your development team or create an issue in your project repository.

