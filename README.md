# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

React RTK E-Commerce Cart App

A simple and beginner-friendly E-Commerce Cart Application built using React and Redux Toolkit (RTK).
This project demonstrates product listing, cart management, quantity handling, total price calculation, and PDF receipt download functionality.

Features
Product Listing Page
Add to Cart Functionality
Remove from Cart
Increase / Decrease Product Quantity
Dynamic Cart Total Calculation
Redux Toolkit State Management
Responsive UI
PDF Receipt Download on Order Placement
React Functional Components
React Hooks (useState, useEffect, useSelector, useDispatch)
Tech Stack
React.js
Redux Toolkit (RTK)
React Redux
JavaScript
HTML5
CSS3
jsPDF
Project Structure
src/
│
├── components/
│ ├── Header.jsx
│ ├── ProductList.jsx
│ ├── CartList.jsx
│
├── redux/
│ ├── store.js
│ ├── cartSlice.js
│
├── App.js
├── index.js
Installation

Clone the repository:

git clone https://github.com/MrPro9420/react-rtk.git

Move into the project folder:

cd react-rtk

Install dependencies:

npm install

Start the development server:

npm start

The application will run on:

http://localhost:3000
Redux Concepts Used
Store
Slice
Reducers
Actions
Dispatch
useSelector
useDispatch
Cart Functionalities
Add product to cart
Update quantity
Remove product
Calculate total amount dynamically
Prevent quantity below minimum value
PDF Receipt Download

This project uses jsPDF to generate and download order receipts in PDF format after placing an order.

Install jsPDF:

npm install jspdf
Future Improvements
Backend Integration
User Authentication
Payment Gateway
Product Search & Filters
Order History
Database Integration
Responsive Mobile Design
Learning Outcome

This project helped in understanding:

React component architecture
Redux Toolkit state management
Handling cart logic
Dynamic rendering in React
Managing quantities and totals
PDF generation in React applications
Author

Prabhat Pal
