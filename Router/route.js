const express = require('express')
const productController = require('../Controller/productController')

const router = new express.Router()

// Add product
router.post('/products', productController.addProductController)

// Get all products
router.get('/products', productController.getAllProductsController)

// Update product
router.put('/products/:id', productController.updateProductController)

// Delete product
router.delete('/products/:id', productController.deleteProductController)

module.exports = router