# ShopHub - Simple E-Commerce Website

A beginner-friendly, fully functional e-commerce website built with **HTML, CSS, and JavaScript** (no frameworks or backend required).

## 🎯 Features

✅ **Product Listing** - Display 8 products with images, names, prices, and descriptions  
✅ **Shopping Cart** - Add/remove products, update quantities, view totals  
✅ **Search Function** - Filter products by name in real-time  
✅ **Product Details Modal** - Click on products to view full details  
✅ **Local Storage** - Cart persists even after page refresh  
✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop  
✅ **Hover Effects** - Interactive buttons and product cards  
✅ **Checkout Simulation** - Mock checkout with order summary  

## 📁 Project Structure

```
commerce/
├── index.html          # Main HTML file with page structure
├── style.css           # All CSS styling and responsive design
├── script.js           # JavaScript logic for functionality
├── images/             # Folder for product images (currently uses external URLs)
└── README.md          # This file
```

## 🚀 How to Run

### Option 1: Open in Browser (Easiest)
1. Navigate to the project folder: `cd /Users/ayushraj/commerce`
2. Open `index.html` directly in your web browser:
   - **Mac/Linux**: Double-click `index.html` OR `open index.html`
   - **Windows**: Double-click `index.html` OR right-click → Open with → Browser

### Option 2: Use Local Server (Recommended)
For best results with image loading, run a local server:

```bash
# Using Python 3
cd /Users/ayushraj/commerce
python3 -m http.server 8000

# Then open: http://localhost:8000
```

Or use Node.js:
```bash
npx http-server /Users/ayushraj/commerce
```

## 📖 How to Use

### 1. Browse Products
- The home page displays all available products in a grid
- Hover over products to see the lift effect
- Each product shows: image, name, description, and price

### 2. Search Products
- Use the search bar at the top to filter products by name
- Type to see real-time results
- Click "Clear" to reset the search

### 3. View Product Details
- Click the **"Details"** button on any product card
- A modal popup shows full product information
- View stock availability
- Add product directly to cart from the modal

### 4. Add to Cart
- Click **"Add to Cart"** button on product card or modal
- Product quantity automatically increases if already in cart
- See green notification confirming the addition
- Cart count badge updates in the header

### 5. View & Manage Cart
- Click the **🛒 Cart** button in the header
- View all items in your cart with quantities and subtotals
- **Update Quantity**: Change the number in the quantity input
- **Remove Item**: Click the "Remove" button
- **View Totals**: See total items and total price
- **Proceed to Checkout**: Click the checkout button (shows order summary)

### 6. Checkout
- Review your order summary
- Click **"Proceed to Checkout"**
- See confirmation with total price
- Cart automatically clears after checkout

### 7. Keyboard Shortcuts
- Press **ESC** to close any modal

## 💾 Data Persistence

- Your cart is automatically saved to browser's **Local Storage**
- Cart data persists even if you:
  - Refresh the page
  - Close and reopen the browser
  - Close the tab and come back later
- Clear cart by removing all items or completing checkout

## 🎨 Customization Guide

### Add New Products
Edit `script.js` and add items to the `products` array:

```javascript
const products = [
    {
        id: 9,
        name: "Your Product Name",
        price: 99.99,
        image: "https://your-image-url.com/image.jpg",
        description: "Your product description here",
        stock: 25
    },
    // ... more products
];
```

### Change Colors
Edit `style.css` to modify the gradient colors:

```css
/* Header gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Or change button colors */
.btn-primary { background-color: #667eea; }
```

### Modify Product Display
In `style.css`, change the grid columns:

```css
.products-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    /* Change 280px to adjust card width */
}
```

## 🔧 Technical Details

### JavaScript Concepts Used
- **Arrays & Objects** - Store product and cart data
- **DOM Manipulation** - Create and update HTML elements dynamically
- **Event Listeners** - Handle button clicks and input changes
- **Local Storage API** - Persist cart data
- **Template Literals** - Generate HTML strings
- **Array Methods** - Filter, map, find, forEach
- **Closures & Scope** - Manage state and functions

### CSS Concepts Used
- **CSS Grid** - Product layout
- **Flexbox** - Navigation and card layouts
- **Media Queries** - Responsive design
- **Gradients** - Beautiful header background
- **Transitions & Animations** - Smooth interactions
- **Pseudo-classes** - Hover effects

### HTML Semantic Structure
- Proper heading hierarchy
- Semantic elements (header, main, footer, section)
- ARIA attributes for accessibility
- Meta tags for viewport responsiveness

## 📱 Browser Compatibility

✅ Chrome/Edge (Latest)  
✅ Firefox (Latest)  
✅ Safari (Latest)  
✅ Mobile browsers (iOS Safari, Chrome Mobile)  

**Note**: Local Storage must be enabled in browser

## 🐛 Troubleshooting

### Images not showing?
- External URLs are used (Unsplash). Check internet connection.
- Images will show placeholder if URL is unavailable.
- To use local images:
  1. Add images to the `images/` folder
  2. Update image paths in `script.js`: `image: "images/product-name.jpg"`

### Cart not persisting?
- Check if browser has Local Storage enabled
- Clear browser cache and try again
- Try a different browser

### Page not loading?
- Make sure all three files are in the same directory
- Open with a local server (see "How to Run" section)
- Check browser console for errors (F12)

## 📚 Code Structure

### `index.html`
- Header with navigation and cart badge
- Search section with search bar
- Products grid container
- Cart modal (hidden, shows on click)
- Product details modal
- Footer

### `style.css`
- Global styles and reset
- Header and navigation styling
- Products grid and card styling
- Modal styling and animations
- Responsive breakpoints (768px, 480px)

### `script.js`
- Product data array
- Cart state management
- Product rendering functions
- Search/filter functionality
- Cart management (add, remove, update)
- Modal opening/closing
- Local Storage integration
- Event listeners setup
- Initialization function

## 📝 Comments

The code includes detailed comments explaining:
- Each section's purpose
- Function responsibilities
- Important logic flow
- Responsive design breakpoints

## 🎓 Learning Resources

This project teaches:
- Basic web development workflow
- DOM manipulation without frameworks
- Event handling and user interaction
- State management with JavaScript
- CSS layouts and responsiveness
- Browser APIs (Local Storage)
- Code organization and comments

## 📄 License

This project is open-source and free to use for educational purposes.

## 🤝 Contributing

Feel free to:
- Modify and customize the code
- Add new features
- Improve the design
- Fix any bugs

---

**Happy Coding! 🎉**

Built with ❤️ for learning web development.
