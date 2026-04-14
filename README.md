# Shop Project

## Description

A Node.js backend practice application built with Express.js. This project simulates an e-commerce platform backend with a **custom file-based database layer**, instead of using a traditional database system.

The core focus of this project is designing and managing a lightweight persistence mechanism using JSON files, handling data consistency, read/write operations, and basic relational logic (e.g., product–cart relationships) manually.

Server-side rendering is implemented using EJS templates.

---

## Key Focus: File-Based Database System

Unlike typical backend applications that rely on databases (e.g., MongoDB, PostgreSQL), this project uses a **self-managed file-based storage system**.

### Features of the File-Based DB Approach:

* Data is stored in JSON files (`/data` directory)
* Manual implementation of:

  * CRUD operations (Create, Read, Update, Delete)
  * ID management using UUID
  * Data persistence using Node.js `fs` module
* Simulated relational behavior:

  * Linking products with cart items via IDs
* Asynchronous file handling using `fs/promises`
* Error handling for file read/write operations

This approach provides a deeper understanding of:

* How databases work under the hood
* Data consistency challenges
* Backend architecture fundamentals

---

## Technologies Used

* **Node.js**
* **Express.js**
* **EJS** (Embedded JavaScript Templating)
* **UUID** (for unique identifier generation)
* **Nodemon** (for development auto-restart)
* **fs/promises** (for file-based data persistence)

---

## Project Structure

* `app.js`
  Main application entry point and Express server configuration.

* `/controller`
  Handles application logic and request flow:

  * `app_controller.js`
  * `admin_router_controller.js`
  * `user_router_controller.js`

* `/model`
  Core layer implementing the **file-based database logic**:

  * `product.js` → product CRUD operations via JSON
  * `cart.js` → cart state management and product merging logic

* `/router`
  Express route definitions:

  * `shop.js`
  * `add-admin.js`

* `/views`
  EJS templates for server-side rendering:

  * `/admin`
  * `/shop`
  * `error.ejs`

* `/data`
  JSON-based storage layer:

  * `mydata.json` → product data
  * `cart.json` → cart data

* `/public`
  Static assets (CSS, etc.)

* `/utils`
  Helper utilities:

  * `path.js`

* `/log`
  Application logs:

  * `logFile.txt`

---

## Requirements

Ensure Node.js is installed on your system.

---

## Installation & Setup

1. Navigate to the project directory:

   ```bash
   cd ShopProject
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open in browser:

   ```
   http://localhost:3000
   ```

---

## Notes

This project intentionally avoids using a database to emphasize:

* Low-level data handling
* Backend fundamentals
* Understanding persistence mechanisms

It is particularly useful for learning how higher-level database abstractions (ORMs, NoSQL systems) operate internally.
