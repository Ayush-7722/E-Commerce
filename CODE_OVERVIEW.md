# ShopHub - Code Overview & Documentation

## File Descriptions

### index.html (Main Structure)

**Purpose:** Defines the entire website structure and layout using semantic HTML5.

**Key Sections:**

1. **Header**
   - Logo: "🛍️ ShopHub"
   - Navigation menu (Home, Shop, Cart)
   - Cart badge showing item count

2. **Search Section**
   - Search input for real-time filtering
   - Clear button to reset search

3. **Products Section**
   - Grid container where products are rendered dynamically
   - Updated by JavaScript

4. **Modals**
   - Cart Modal: Shows shopping cart items and checkout button
   - Product Modal: Shows product details in a popup

5. **Footer**
   - Copyright information

---

## style.css (Complete Styling)

**Organization:**

```css
/* GLOBAL STYLES */
- Reset margins/padding
- Set font family and colors
- Smooth scrolling

/* HEADER & NAVIGATION */
- Gradient purple background
- Sticky position
- Flexbox layout
- Cart badge styling

/* SEARCH SECTION */
- Search input styling
- Clear button styling
- Purple gradient background

/* PRODUCTS SECTION */
- CSS Grid layout (responsive)
- Product card styling
- Hover effects and animations

/* BUTTONS */
- Primary button (Add to Cart)
- Secondary button (Details)
- Danger button (Remove)

/* MODALS */
- Modal backdrop (semi-transparent)
- Modal content box
- Slide-in animations
- Cart item layout

/* RESPONSIVE DESIGN */
- Tablet breakpoint (768px)
- Mobile breakpoint (480px)
- Flexible grid
- Touch-friendly buttons
```

**Color Palette:**
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Danger: `#ff6b6b` (Red)
- Success: `#4caf50` (Green)
- Background: `#f5f5f5` (Light Gray)

---

## script.js (All Functionality)

### 1. Product Data
```javascript
const products = [...]
// 8 products with: id, name, price, image, description, stock
```

### 2. Cart State
```javascript
let cart = []  // Array of cart items
function loadCart()      // Load from localStorage
function saveCart()      // Save to localStorage
```

### 3. Product Rendering
```javascript
renderProducts()         // Display products to page
createProductCard()      // Create single product element
```

### 4. Search Functionality
```javascript
filterProducts()         // Filter by search query
searchInput.addEventListener('input', ...)
clearSearchBtn.addEventListener('click', ...)
```

### 5. Cart Management
```javascript
addProductToCart()       // Add product, increase qty
removeProductFromCart()  // Remove completely
updateCartItemQuantity() // Change quantity
calculateCartTotals()    // Get total items and price
updateCartUI()          // Update all cart displays
```

### 6. Cart Items Display
```javascript
renderCartItems()        // Show items in modal
createCartItemElement()  // Create cart item element
showAddedNotification()  // Green success notification
```

### 7. Modal Management
```javascript
// Cart Modal
openCartModal()
closeCartModal()

// Product Modal
openProductModal()
closeProductModal()
```

### 8. Checkout
```javascript
checkoutBtn.addEventListener('click', ...)
// Shows order summary and clears cart
```

### 9. Keyboard Shortcuts
```javascript
document.addEventListener('keydown', ...)
// ESC key closes modals
```

### 10. Initialization
```javascript
initializeApp()
// Runs on page load
// Loads cart, renders products, updates UI
```

---

## Function Reference Guide

### Product Functions

| Function | Purpose | Parameters | Returns |
|----------|---------|------------|---------|
| `renderProducts()` | Display products on page | productsToRender (optional) | void |
| `createProductCard()` | Create a product card element | product (object) | HTMLElement |
| `filterProducts()` | Search and filter products | query (string) | void |

### Cart Functions

| Function | Purpose | Parameters | Returns |
|----------|---------|------------|---------|
| `addProductToCart()` | Add product to cart | productId (number) | void |
| `removeProductFromCart()` | Remove product from cart | productId (number) | void |
| `updateCartItemQuantity()` | Change item quantity | productId, quantity | void |
| `calculateCartTotals()` | Get cart totals | none | {totalItems, totalPrice} |
| `updateCartUI()` | Update all cart displays | none | void |
| `renderCartItems()` | Show items in cart modal | none | void |

### Modal Functions

| Function | Purpose | Parameters | Returns |
|----------|---------|------------|---------|
| `openCartModal()` | Show cart modal | none | void |
| `closeCartModal()` | Hide cart modal | none | void |
| `openProductModal()` | Show product details modal | product (object) | void |
| `closeProductModal()` | Hide product details modal | none | void |

### Storage Functions

| Function | Purpose | Parameters | Returns |
|----------|---------|------------|---------|
| `loadCart()` | Load cart from localStorage | none | void |
| `saveCart()` | Save cart to localStorage | none | void |

---

## Data Flow Diagram

```
User Interaction
    ↓
Event Listener (click, input, change)
    ↓
JavaScript Function
    ↓
Update Cart/Products Array
    ↓
Save to localStorage
    ↓
Update DOM Elements
    ↓
Display to User
```

---

## Event Listeners

### Button Events
```javascript
// "Add to Cart" button
.addEventListener('click', addProductToCart)

// "Remove from Cart" button
.addEventListener('click', removeProductFromCart)

// "Details" button
.addEventListener('click', openProductModal)

// Cart link
.addEventListener('click', openCartModal)

// Checkout button
.addEventListener('click', checkout)
```

### Input Events
```javascript
// Search input
searchInput.addEventListener('input', filterProducts)

// Quantity input
.addEventListener('change', updateCartItemQuantity)
```

### Modal Close Events
```javascript
// Close button click
closeBtn.addEventListener('click', closeModal)

// Click outside modal
modal.addEventListener('click', closeModal)

// ESC key press
document.addEventListener('keydown', event.key === 'Escape')
```

---

## CSS Classes Reference

| Class | Purpose | Used On |
|-------|---------|---------|
| `.header` | Header styling | `<header>` |
| `.nav-link` | Navigation links | `<a>` tags |
| `.cart-count` | Cart badge | Badge span |
| `.search-section` | Search area | Section |
| `.products-grid` | Product grid layout | Container |
| `.product-card` | Individual product | Product card |
| `.product-image` | Product image | `<img>` |
| `.product-body` | Product info area | Card content |
| `.btn` | Button base styles | `<button>` |
| `.btn-primary` | Primary button | Add to Cart |
| `.btn-secondary` | Secondary button | Details |
| `.btn-danger` | Danger button | Remove |
| `.modal` | Modal backdrop | Modal div |
| `.modal-content` | Modal content box | Content div |
| `.cart-item` | Cart item row | Item div |
| `.empty-cart` | Empty cart message | Message div |
| `.footer` | Footer | `<footer>` |

---

## LocalStorage Structure

The cart is saved in localStorage as a JSON string:

```json
{
  "cart": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "price": 79.99,
      "quantity": 2
    },
    {
      "id": 3,
      "name": "USB-C Cable",
      "price": 12.99,
      "quantity": 1
    }
  ]
}
```

Access in DevTools Console:
```javascript
// View cart
JSON.parse(localStorage.getItem('cart'))

// Clear cart
localStorage.clear()

// Check if item exists
localStorage.getItem('cart')
```

---

## Responsive Breakpoints

### Desktop (1200px and above)
- Full-width layout
- 3-4 products per row
- All features visible
- Normal spacing

### Tablet (768px - 1199px)
- 2-3 products per row
- Adjusted padding
- Navigation adjusts
- Modal still full-featured

### Mobile (480px - 767px)
- 1 product per row
- Stacked layout
- Larger touch targets
- Modal takes full width
- Hamburger menu-friendly

### Extra Small (Below 480px)
- Single column layout
- Minimal padding
- Large buttons
- Full-width modals

---

## Performance Considerations

✅ **Optimized for:**
- No library overhead
- Minimal DOM manipulation
- Efficient filtering with array.filter()
- Single localStorage call on load
- Event delegation where possible

✅ **Best Practices Used:**
- Semantic HTML
- CSS Grid for layout
- Flexbox for components
- Minimal repaints
- Efficient selectors

---

## Browser APIs Used

| API | Purpose | Example |
|-----|---------|---------|
| **LocalStorage** | Save cart data | `localStorage.setItem()` |
| **DOM API** | Manipulate HTML | `document.getElementById()` |
| **Event API** | Handle interactions | `addEventListener()` |
| **String Methods** | Text manipulation | `.toLowerCase()`, `.includes()` |
| **Array Methods** | Data processing | `.filter()`, `.find()`, `.forEach()` |

---

## Common Modifications

### Add Product Feature
Add to `products` array:
```javascript
{
    id: 9,
    name: "New Product",
    price: 49.99,
    image: "url",
    description: "Description",
    stock: 20
}
```

### Change Gradient Colors
Edit `.header` in CSS:
```css
background: linear-gradient(135deg, #your-color-1, #your-color-2);
```

### Adjust Grid Columns
Edit `.products-grid` in CSS:
```css
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
```

### Add Price Range Filter
Create new function:
```javascript
function filterByPrice(min, max) {
    return products.filter(p => p.price >= min && p.price <= max);
}
```

---

## Debugging Tips

### Log Cart Content
```javascript
console.log('Current cart:', cart);
console.log('Total items:', calculateCartTotals().totalItems);
```

### Test Product Addition
```javascript
addProductToCart(1);
console.log('Cart after:', cart);
```

### Check localStorage
```javascript
console.log('Saved data:', JSON.parse(localStorage.getItem('cart')));
```

### Inspect DOM Element
```javascript
console.log('Product grid:', document.getElementById('productsList'));
```

---

## Quick Reference

**To modify the store:**
1. Edit products in `script.js` (lines 1-50)
2. Change colors in `style.css` (search for color values)
3. Update text in `index.html` (search for content)

**To add features:**
1. Create function in `script.js`
2. Add event listener
3. Add HTML if needed
4. Add CSS styling

**To deploy:**
1. All files together in same folder
2. Open `index.html` in browser
3. Share folder with others
4. Or upload to web host

---

**This project is beginner-friendly and well-commented. Read the code comments for detailed explanations of each section!**
