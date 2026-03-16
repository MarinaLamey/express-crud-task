const express = require('express');
const path = require('path');
// 1. You must import the routes file here
const productRoutes = require('./routes/productRoutes'); 

const app = express();

/**
 * Middleware
 */
app.use(express.json());

// Serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, '../public')));

/**
 * API Routes
 */
// 2. Now productRoutes is defined and can be used here
app.use('/api', productRoutes);

module.exports = app;