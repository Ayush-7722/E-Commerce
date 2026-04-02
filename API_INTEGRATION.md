# API Integration Guide - ShopHub

## What Changed?

The e-commerce website now fetches **real product data** from a free public API instead of using hardcoded static data.

## APIs Available

### 1. Open Food Facts API (Default)
- **URL**: `https://world.openfoodfacts.org/api/v0/products`
- **Type**: Free, No Authentication Needed
- **Data**: Food & beverage products with brands, prices, images
- **Pros**: Real product data, comprehensive
- **Cons**: May have missing prices or images

### 2. JSONPlaceholder Mock API (Fallback)
- **URL**: `https://jsonplaceholder.typicode.com/posts`
- **Type**: Free, No Authentication Needed
- **Data**: Fake posts used as product titles
- **Pros**: Always works, reliable
- **Cons**: Generated data, not real products

### 3. Best Buy API (Optional - Requires Key)
- **URL**: `https://api.bestbuy.com/v1/products/`
- **Type**: Requires API Key (Keep Private!)
- **Data**: Real electronics products

## How It Works

```javascript
// 1. When page loads, initializeApp() is called
// 2. Calls fetchProductsFromAPI()
// 3. Fetches data from Open Food Facts
// 4. Transforms API data into our product format
// 5. If API fails, uses fallback products
// 6. Displays products on the page
```

## Using Different APIs

### To Switch to JSONPlaceholder Mock API

Edit the `initializeApp()` function in `script.js`:

```javascript
async function initializeApp() {
    loadCart();
    productsList.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Loading products...</p>';
    
    // Change this line:
    const apiSuccess = await fetchProductsFromAPI();  // ← Current
    // To this:
    const apiSuccess = await fetchProductsFromMockAPI();  // ← Mock API
    
    renderProducts(products);
    updateCartUI();
}
```

### To Use Best Buy API (Advanced)

1. **Get API Key**
   - Visit: https://developer.bestbuy.com/
   - Register and get your API key

2. **Store API Key Safely**
   
   Create a new file `config.js`:
   ```javascript
   const API_CONFIG = {
       BEST_BUY_KEY: 'YOUR_API_KEY_HERE'  // Keep this private!
   };
   ```

   **IMPORTANT**: Add `config.js` to `.gitignore` so it's not shared publicly:
   ```
   config.js
   node_modules/
   .env
   ```

3. **Reference in HTML**
   
   Add before `script.js` in `index.html`:
   ```html
   <script src="config.js"></script>
   <script src="script.js"></script>
   ```

4. **Create Best Buy Fetch Function**
   
   Add this to `script.js`:
   ```javascript
   async function fetchProductsFromBestBuy() {
       try {
           // Popular electronics to fetch
           const productIds = [8880044, 8880045, 8880046];
           
           const response = await fetch(
               `https://api.bestbuy.com/v1/products/${productIds[0]}.json?show=sku,name,salePrice,largeImage&apiKey=${API_CONFIG.BEST_BUY_KEY}`
           );
           
           if (!response.ok) throw new Error('Best Buy API failed');
           
           const data = await response.json();
           // Transform and use the data
           return true;
       } catch (error) {
           console.warn('Best Buy API failed:', error);
           return false;
       }
   }
   ```

5. **Use in initializeApp()**
   
   ```javascript
   const apiSuccess = await fetchProductsFromBestBuy();
   ```

## Current Product Transformation

The API data is transformed to our product format:

```javascript
{
    id: 1,                              // Unique identifier
    name: "Product Name",               // From API
    price: 29.99,                       // From API or generated
    image: "https://...",               // From API
    description: "Product details",     // From API brands/description
    stock: 25                           // Randomly generated
}
```

## Handling API Failures

The system automatically falls back to hardcoded products if:
- Network is down
- API is unavailable
- API returns no data
- API response format is wrong

```javascript
// Graceful fallback
catch (error) {
    console.warn('API fetch failed, using fallback products:', error);
    products = [...fallbackProducts];
    return false;
}
```

## Testing Different APIs

### Test in Browser Console

```javascript
// Fetch from Open Food Facts
await fetchProductsFromAPI();

// Fetch from Mock API
await fetchProductsFromMockAPI();

// Check loaded products
console.log(products);
```

## CORS and Browser Security

Some APIs may have **CORS restrictions** (can't be called from browser).

Solutions:
1. **Use APIs with CORS enabled** ✅ (Our current APIs)
2. **Use CORS proxy**: `https://cors-anywhere.herokuapp.com/`
3. **Use a backend server** to fetch data (not covered in this project)

Example with CORS proxy:
```javascript
const response = await fetch(
    'https://cors-anywhere.herokuapp.com/https://api.example.com/products'
);
```

## Free APIs You Can Use

### E-Commerce/Products
- **Open Food Facts**: Food products (current)
- **Fakestoreapi**: Fake store products
- **JSONPlaceholder**: Mock data (current fallback)
- **Unsplash API**: Product images (free tier)

### How to Use Fakestoreapi

```javascript
async function fetchProductsFromFakeStore() {
    try {
        const response = await fetch('https://fakestoreapi.com/products?limit=8');
        const data = await response.json();
        
        products = data.map((product, index) => ({
            id: product.id,
            name: product.title,
            price: parseFloat(product.price),
            image: product.image,
            description: product.description,
            stock: Math.floor(Math.random() * 50) + 5
        }));
        
        return true;
    } catch (error) {
        console.warn('FakeStore API failed:', error);
        products = [...fallbackProducts];
        return false;
    }
}
```

Then use it:
```javascript
const apiSuccess = await fetchProductsFromFakeStore();
```

## Security Best Practices

⚠️ **NEVER share API keys publicly!**

✅ **DO:**
- Store keys in `.env` files (Node.js/backend)
- Store keys in `config.js` with `.gitignore`
- Store keys in environment variables
- Use backend servers to proxy API calls

❌ **DON'T:**
- Hardcode API keys in JavaScript files
- Commit API keys to git repositories
- Share API keys in chat/forums
- Upload keys to public servers

## Monitoring API Requests

In Browser DevTools (F12):

1. **Network Tab**
   - See all API requests
   - Check response status
   - View response data

2. **Console Tab**
   - See errors and logs
   - Type `products` to view loaded data

## Rate Limiting

Most free APIs have rate limits:
- Open Food Facts: ~100 requests/minute
- JSONPlaceholder: ~1000 requests/minute
- Fakestoreapi: No limits

If you hit rate limits, implement caching:

```javascript
// Cache products for 1 hour
async function fetchProductsWithCache() {
    const cached = localStorage.getItem('productsCache');
    const cacheTime = localStorage.getItem('productsCacheTime');
    
    if (cached && cacheTime) {
        const age = Date.now() - parseInt(cacheTime);
        if (age < 3600000) {  // 1 hour
            products = JSON.parse(cached);
            return true;
        }
    }
    
    // Fetch new data
    const success = await fetchProductsFromAPI();
    
    if (success) {
        localStorage.setItem('productsCache', JSON.stringify(products));
        localStorage.setItem('productsCacheTime', Date.now().toString());
    }
    
    return success;
}
```

## Troubleshooting

### "Failed to fetch" Error
- Check internet connection
- Check if API URL is correct
- Check browser console (F12)

### CORS Error
- API may not allow browser requests
- Use a different API or backend proxy
- Check API documentation

### Empty Products
- API returned data but format was wrong
- Check console for actual API response
- Verify data transformation logic

### Images Not Loading
- Check image URLs in API response
- API may not include images
- Use placeholder images as fallback

## Summary

Your ShopHub now:
✅ Loads real products from APIs
✅ Falls back gracefully if API fails
✅ Supports multiple API sources
✅ Handles errors properly
✅ Caches data locally
✅ No API keys exposed

Enjoy! 🚀
