# 🍵 Serenity Tea House Website

A beautiful, responsive website for a premium tea shop featuring an interactive product catalog, shopping cart, and contact form.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Product Catalog**: Browse 15+ premium tea varieties
- **Category Filtering**: Filter teas by type (Green, Black, Oolong, Herbal, White)
- **Shopping Cart**: Add products to cart with live cart counter
- **Smooth Animations**: Beautiful hover effects and transitions
- **Contact Form**: Get in touch with the tea shop
- **Modern UI**: Clean, professional design with tea-themed color scheme

## Technologies Used

- **HTML5**: Semantic markup for better SEO
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript**: Interactive features and dynamic content
- **Google Fonts**: Playfair Display and Lato fonts

## File Structure

```
tea-shop/
├── index.html      # Main HTML file
├── styles.css      # All CSS styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How to Use

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server required - it's a static website!

2. **Browse Products**
   - Scroll to the "Our Tea Collection" section
   - Use filter buttons to view specific tea categories
   - Click "Add to Cart" to add products

3. **View Cart**
   - Click the cart icon in the navigation (shows item count)
   - Review your items and remove if needed
   - Click "Proceed to Checkout" to complete order

4. **Contact Form**
   - Scroll to the "Get in Touch" section
   - Fill out the form to send a message

## Features Breakdown

### Navigation
- Fixed navigation bar with smooth scroll
- Responsive hamburger menu for mobile
- Shopping cart with live item counter

### Hero Section
- Eye-catching gradient background
- Clear call-to-action button

### About Section
- Company story and values
- Statistics showcase (150+ teas, 30+ countries, 10K+ customers)

### Product Catalog
- 15 premium tea products
- Category filtering (All, Green, Black, Oolong, Herbal, White)
- Add to cart functionality
- Price display

### Health Benefits
- 6 key benefits of drinking tea
- Icon-based visual representation

### Testimonials
- Customer reviews and ratings
- Social proof section

### Contact Form
- Name, email, and message fields
- Form validation
- Success notification

### Shopping Cart Modal
- View all cart items
- Remove items
- See total price
- Checkout functionality

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2d5016;
    --secondary-color: #6b8e23;
    --accent-color: #8fbc8f;
}
```

### Products
Edit the `teaProducts` array in `script.js`:
```javascript
const teaProducts = [
    {
        id: 1,
        name: "Your Tea Name",
        category: "green",
        price: 24.99,
        description: "Tea description",
        icon: "🍵"
    }
];
```

### Company Information
Update contact details in `index.html` in the Contact section.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

Possible additions for future versions:
- Backend integration for real payment processing
- User accounts and order history
- Product reviews and ratings
- Blog section for tea education
- Email newsletter signup
- Multiple product images
- Product search functionality
- Wishlist feature

## License

This is a demo website created for educational purposes.

## Credits

- Icons: Emoji icons (native)
- Fonts: Google Fonts (Playfair Display, Lato)
- Design: Custom design inspired by modern e-commerce trends

---

**Enjoy your tea shopping experience! 🍵**
