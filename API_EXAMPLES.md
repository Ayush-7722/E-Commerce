# API Examples for ShopHub

This file contains code snippets for integrating different APIs into your e-commerce website.

## 📚 Table of Contents

1. [Open Food Facts API](#open-food-facts-api) ✅ Current
2. [JSONPlaceholder API](#jsonplaceholder-api) ✅ Current (Fallback)
3. [FakeStore API](#fakestore-api)
4. [Best Buy API](#best-buy-api)
5. [Pexels Images API](#pexels-images-api)

---

## Open Food Facts API

**Status**: ✅ Currently Implemented  
**URL**: https://world.openfoodfacts.org/api/v0/products  
**Auth**: None required  
**Rate Limit**: ~100 requests/minute

### What's Available
- Food products from around the world
- Brand names
- Prices
- Product images
- Nutrition information

### Code
```javascript
async function fetchProductsFromAPI() {
    try {
        const response = await fetch(
            'https://world.openfoodfacts.org/api/v0/products?page=1&page_size=8&sort=popularity'
        );

        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        const apiProducts = data.products || [];

        if (apiProducts.length > 0) {
            products = apiProducts.map((product, index) => ({
                id: index + 1,
                name: product.product_name || 'Unknown Product',
                price: parseFloat(product.price) || (Math.random() * 100 + 10).toFixed(2),
                image: product.image_url || 'https://via.placeholder.com/400?text=No+Image',
                description: product.brands ? `Brand: ${product.brands}` : 'Quality product',
                stock: Math.floor(Math.random() * 50) + 5
            })).slice(0, 8);

            return true;
        } else {
            throw new Error('No products found');
        }
    } catch (error) {
        console.warn('API fetch failed, using fallback products:', error);
        products = [...fallbackProducts];
        return false;
    }
}
```

### API Response Example
```json
{
  "products": [
    {
      "product_name": "Coca-Cola",
      "brands": "The Coca-Cola Company",
      "price": "2.99",
      "image_url": "https://example.com/image.jpg"
    }
  ]
}
```

---

## JSONPlaceholder API

**Status**: ✅ Currently Implemented (Fallback)  
**URL**: https://jsonplaceholder.typicode.com  
**Auth**: None required  
**Rate Limit**: ~1000 requests/minute

### What's Available
- Mock blog posts
- Mock user data
- Always returns data (perfect for testing)

### Code
```javascript
async function fetchProductsFromMockAPI() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/posts?_limit=8'
        );
        
        if (!response.ok) throw new Error('Mock API failed');

        const data = await response.json();
        products = data.map((item, index) => ({
            id: index + 1,
            name: item.title.substring(0, 30),
            price: (Math.random() * 200 + 10).toFixed(2),
            image: `https://picsum.photos/400/400?random=${index}`,
            description: item.body.substring(0, 100) + '...',
            stock: Math.floor(Math.random() * 50) + 5
        }));
        
        return true;
    } catch (error) {
        console.warn('Mock API failed, using fallback:', error);
        products = [...fallbackProducts];
        return false;
    }
}
```

### Use This To
- Test your code without worrying about API issues
- Development and learning
- When you need reliable dummy data

---

## FakeStore API

**Status**: 🔵 Optional Alternative  
**URL**: https://fakestoreapi.com  
**Auth**: None required  
**Rate Limit**: No limits mentioned

### What's Available
- Fake e-commerce products
- Categories (electronics, clothing, etc.)
- Ratings and reviews
- Product descriptions

### Code
```javascript
async function fetchProductsFromFakeStore() {
    try {
        const response = await fetch(
            'https://fakestoreapi.com/products?limit=8'
        );
        
        if (!response.ok) throw new Error('FakeStore API failed');

        const data = await response.json();
        
        products = data.map((product, index) => ({
            id: product.id,
            name: product.title,
            price: parseFloat(product.price).toFixed(2),
            image: product.image,
            description: product.description.substring(0, 100) + '...',
            stock: Math.floor(Math.random() * 50) + 5
        }));
        
        console.log('Loaded products from FakeStore API');
        return true;
    } catch (error) {
        console.warn('FakeStore API failed:', error);
        products = [...fallbackProducts];
        return false;
    }
}
```

### API Response Example
```json
[
  {
    "id": 1,
    "title": "Fjallraven Backpack",
    "price": 109.95,
    "description": "Your perfect pack for everyday...",
    "image": "https://fakestoreapi.com/image.jpg",
    "category": "electronics"
  }
]
```

### By Category
```javascript
// Fetch only electronics
const response = await fetch(
    'https://fakestoreapi.com/products/category/electronics'
);

// Available categories: electronics, jewelery, men's clothing, women's clothing
```

---

## Best Buy API

**Status**: ⚠️ Requires API Key  
**URL**: https://api.bestbuy.com  
**Auth**: Required (API Key)  
**Rate Limit**: 2000 requests per hour

### Setup Instructions

1. **Get Your API Key**
   - Go to: https://developer.bestbuy.com/
   - Click "Create an Account"
   - Verify email
   - Create an app
   - Copy your API key

2. **Create config.js**
   ```javascript
   // config.js
   const API_CONFIG = {
       BEST_BUY_KEY: 'YOUR_KEY_HERE'
   };
   ```

3. **Add to index.html** (before script.js)
   ```html
   <script src="config.js"></script>
   <script src="script.js"></script>
   ```

4. **Add to .gitignore** (keep key private!)
   ```
   config.js
   .env
   node_modules/
   ```

### Code
```javascript
async function fetchProductsFromBestBuy() {
    try {
        // Search for "electronics" products
        const query = 'search=electronics&pageSize=8';
        const url = `https://api.bestbuy.com/v1/products?${query}&apiKey=${API_CONFIG.BEST_BUY_KEY}`;
        
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Best Buy API failed');

        const data = await response.json();
        const bestBuyProducts = data.products || [];

        if (bestBuyProducts.length > 0) {
            products = bestBuyProducts.map((product, index) => ({
                id: product.sku || index + 1,
                name: product.name,
                price: parseFloat(product.salePrice || product.regularPrice || 0).toFixed(2),
                image: product.largeImage || product.image || 'https://via.placeholder.com/400',
                description: product.shortDescription || 'Premium electronics product',
                stock: Math.floor(Math.random() * 30) + 5
            })).slice(0, 8);

            console.log('Loaded from Best Buy API');
            return true;
        } else {
            throw new Error('No products found');
        }
    } catch (error) {
        console.warn('Best Buy API failed:', error);
        products = [...fallbackProducts];
        return false;
    }
}
```

### Available Endpoints

**Search products**
```javascript
/v1/products?search=iphone&pageSize=8&apiKey=KEY
```

**Get product details**
```javascript
/v1/products/6230944.json?show=sku,name,salePrice,largeImage&apiKey=KEY
```

**Search by category**
```javascript
/v1/categories/abcat0502000.json?apiKey=KEY
```

### Response Format
```json
{
  "products": [
    {
      "sku": 6230944,
      "name": "iPhone 13",
      "salePrice": 799.99,
      "regularPrice": 899.99,
      "largeImage": "https://image.url",
      "shortDescription": "Apple iPhone 13"
    }
  ]
}
```

---

## Pexels Images API

**Status**: 🔵 Optional (Use for better product images)  
**URL**: https://api.pexels.com  
**Auth**: Required (Free API Key)  
**Rate Limit**: 200 requests/hour (free tier)

### Get API Key
1. Visit: https://www.pexels.com/api/
2. Sign up
3. Create application
4. Copy API key

### Code
```javascript
// Fetch product images from Pexels
async function getProductImages() {
    const PEXELS_KEY = 'YOUR_KEY_HERE';
    
    const queries = [
        'headphones',
        'smartwatch',
        'cable',
        'phone case',
        'power bank',
        'screen protector',
        'speaker',
        'phone stand'
    ];
    
    const images = [];
    
    for (let query of queries) {
        try {
            const response = await fetch(
                `https://api.pexels.com/v1/search?query=${query}&per_page=1&page=1`,
                {
                    headers: {
                        'Authorization': PEXELS_KEY
                    }
                }
            );
            
            const data = await response.json();
            if (data.photos.length > 0) {
                images.push(data.photos[0].src.medium);
            }
        } catch (error) {
            console.warn(`Failed to fetch image for ${query}`);
        }
    }
    
    return images;
}

// Use in product loading
async function loadProductsWithImages() {
    const images = await getProductImages();
    
    products = products.map((product, index) => ({
        ...product,
        image: images[index] || product.image
    }));
}
```

---

## Combining Multiple APIs

**Advanced Example**: Use different APIs for different purposes

```javascript
async function loadEnhancedProducts() {
    try {
        // Get products from FakeStore
        const response = await fetch('https://fakestoreapi.com/products?limit=8');
        const fakeProducts = await response.json();
        
        // Get images from Pexels
        const images = await getProductImages();
        
        // Combine data
        products = fakeProducts.map((product, index) => ({
            id: product.id,
            name: product.title,
            price: product.price,
            image: images[index] || product.image,
            description: product.description,
            stock: Math.floor(Math.random() * 50) + 5
        }));
        
        return true;
    } catch (error) {
        console.warn('Failed to load enhanced products:', error);
        return false;
    }
}
```

---

## Quick Switch Guide

To change which API your store uses, update the `initializeApp()` function:

```javascript
async function initializeApp() {
    loadCart();
    productsList.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Loading products...</p>';
    
    // Choose one:
    const apiSuccess = await fetchProductsFromAPI();          // Open Food Facts (current)
    // const apiSuccess = await fetchProductsFromMockAPI();   // Mock data
    // const apiSuccess = await fetchProductsFromFakeStore(); // FakeStore
    // const apiSuccess = await fetchProductsFromBestBuy();   // Best Buy (needs key)
    
    renderProducts(products);
    updateCartUI();
}
```

---

## Error Handling Best Practices

```javascript
async function fetchWithErrorHandling() {
    try {
        // 1. Check network
        const response = await fetch(url);
        
        // 2. Check response status
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        // 3. Parse JSON
        const data = await response.json();
        
        // 4. Validate data
        if (!data.products || data.products.length === 0) {
            throw new Error('No products in response');
        }
        
        // 5. Transform data safely
        const transformed = data.products.map(p => ({
            id: p.id || Math.random(),
            name: p.name || 'Unknown',
            price: parseFloat(p.price) || 0,
            image: p.image || 'https://via.placeholder.com/400',
            description: p.description || '',
            stock: p.stock || 0
        }));
        
        return { success: true, data: transformed };
        
    } catch (error) {
        console.error('API Error:', error.message);
        return { success: false, data: null, error: error.message };
    }
}
```

---

## Testing APIs in Browser Console

```javascript
// Test Open Food Facts
fetch('https://world.openfoodfacts.org/api/v0/products?page_size=1')
    .then(r => r.json())
    .then(d => console.log(d.products[0]));

// Test FakeStore
fetch('https://fakestoreapi.com/products/1')
    .then(r => r.json())
    .then(d => console.log(d));

// Test JSONPlaceholder
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(r => r.json())
    .then(d => console.log(d));
```

---

## Resources

- **Open Food Facts**: https://world.openfoodfacts.org/data
- **FakeStore API**: https://fakestoreapi.com/docs
- **Best Buy API**: https://developer.bestbuy.com/
- **JSONPlaceholder**: https://jsonplaceholder.typicode.com/
- **Pexels API**: https://www.pexels.com/api/
- **CORS Proxy**: https://cors-anywhere.herokuapp.com/

---

**Happy API integration! 🚀**
