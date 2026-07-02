const express = require('express');
const cookieParser = require('cookie-parser');

// Pre-register all database models to prevent populate registration errors
require('./models/user.model');
require('./models/product.model');
require('./models/order.model');
require('./models/cart.model');
require('./models/admindel.model');

const authRoutes = require('./routers/auth.route');
const productRoutes = require('./routers/product.route');
const cartRoute = require('./routers/cart.route');
const reviewRoute = require('./routers/review.route');
const orderRoute = require('./routers/order.route');
const adminRoute = require('./routers/admin.route');
const paymentRoute = require('./routers/payment.route');




const app = express();


app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authRoutes)
app.use('/api/seller', productRoutes)
app.use('/api/buyer', productRoutes)
app.use('/api/cart', cartRoute)
app.use('/api/review', reviewRoute)
app.use('/api/orders', orderRoute)
app.use('/api/admin', adminRoute)
app.use('/api/payment', paymentRoute)




module.exports = app;