# React Shopping Cart (State and Props)

A beginner-friendly React shopping cart based on the uploaded demonstration. It uses React `useState` in the parent `App` component and passes data/functions to child components with props.

## Features
- Display a list of products.
- Add products to the cart.
- Increase/decrease product quantity.
- Remove a product from the cart.
- Automatically calculate total item count and total price.
- Responsive layout for desktop and mobile.

## Requirements
- Node.js (LTS recommended)
- npm

## Run the project

1. Extract the ZIP file.
2. Open the `react-shopping-cart` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To create a production build, run `npm run build`.

## Project structure

```text
react-shopping-cart/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data.js
    ├── styles.css
    └── components/
        ├── ProductList.jsx
        ├── ProductCard.jsx
        ├── Cart.jsx
        └── CartItem.jsx
```

## Where State and Props are used

- **State:** `App.jsx` uses `useState([])` to store cart items. `setCartItems` updates the cart when a user adds, removes, or changes the quantity of a product.
- **Props:** `App` passes `products` and `onAddToCart` to `ProductList`; `ProductList` passes each `product` and `onAddToCart` to `ProductCard`.
- **Props:** `App` passes `items`, `onChangeQuantity`, `onRemove`, and `totalPrice` to `Cart`; `Cart` passes each `item` and its event handlers to `CartItem`.

The state is kept in the parent (`App`) so both the product list and cart can use the same data. This is called lifting state up.
