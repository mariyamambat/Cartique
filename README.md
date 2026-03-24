# 🛒 Cartique — E-Commerce Product Explorer

A modern, scalable e-commerce frontend built with React and Vite.
Cartique allows users to browse products, apply filters, manage a cart, save items to wishlist, and place orders — all with a smooth and responsive UI.

---

## 🚀 Features

### 🛍️ Product Browsing

* View products in a responsive grid
* Category-based navigation (tabs)
* Product details page with full information

### 🔍 Search, Filter & Sort

* Debounced search for better performance
* Filter by category and price range
* Sort by price and rating

### 🛒 Cart Management

* Add/remove products
* Update quantity dynamically
* Real-time subtotal calculation
* Persistent cart using localStorage

### ❤️ Wishlist

* Save favorite products
* Move items from wishlist to cart
* Persistent wishlist state

### 📦 Orders System

* Place orders from checkout
* View all past orders
* Detailed order view (`/orders/:id`)
* Order status (Placed)
* Stored using Context API + localStorage

### 💳 Checkout

* Form validation using react-hook-form + yup
* Order summary with totals
* Toast notifications for feedback

### ✨ UI/UX Enhancements

* Smooth animations (Framer Motion)
* Toast notifications (React Toastify)
* Responsive design (Tailwind CSS)

---

## 🧠 Tech Stack

* **Frontend:** React 19, Vite
* **Styling:** Tailwind CSS
* **Routing:** React Router DOM
* **State Management:** Context API
* **Forms & Validation:** React Hook Form + Yup
* **API Handling:** Axios
* **Animations:** Framer Motion
* **Notifications:** React Toastify
* **Utilities:** UUID, Swiper

---

## 📁 Project Structure

```
src/
  components/
  context/
    CartContext.jsx
    OrdersContext.jsx
  hooks/
    useProducts.js
    useCart.js
    useDebounce.js
  pages/
    HomePage.jsx
    ProductsPage.jsx
    ProductDetailsPage.jsx
    CartPage.jsx
    WishlistPage.jsx
    CheckoutPage.jsx
    OrdersPage.jsx
    OrderDetailPage.jsx
  routes/
    AppRoutes.jsx
  services/
  utils/
```

---

## 🔄 Application Flow

1. Browse products → apply filters/search
2. View product details
3. Add to cart or wishlist
4. Checkout → place order
5. View order history in **My Orders**

---

## 🧩 Architecture Highlights

* **Context API** used for global state:

  * Cart management
  * Wishlist
  * Orders system

* **Custom Hooks:**

  * `useProducts` → fetch & manage products
  * `useDebounce` → optimize search

* **Persistent State:**

  * Cart, wishlist, and orders stored in localStorage

---

## ⚙️ Setup Instructions

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd cartique
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## 🌐 API Used

* Fake Store API
  https://fakestoreapi.com/products

---



---

## 🚀 Future Improvements

* User authentication (login/signup)
* Backend integration (Node.js + MongoDB)
* Payment gateway integration
* Order tracking (Shipped / Delivered)
* Admin dashboard

---

## 💡 Key Learning Outcomes

* Scalable React architecture
* State management using Context API
* Performance optimization (debounce, memoization)
* Building real-world e-commerce workflows

