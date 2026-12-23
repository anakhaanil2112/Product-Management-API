const products = require('../Model/productModel')

// Add product
exports.addProductController = async (req, res) => {
    try {
        const { name, description, price, category } = req.body

        const newProduct = await products.create({
            name, description, price, category
        })

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: newProduct
        })
    }
    catch (err) {
        handleError(res, err)
    }
}


// Get all products with search and filter
exports.getAllProductsController = async (req, res) => {
    try {
        const { search, category } = req.query
        const price = req.query["price[lte]"]

        const filter = {}

        // Search by name
        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            }
        }

        // Filter by category
        if (category) {
            filter.category = category
        }

        // Filter by price
        if (price !== undefined) {
            filter.price = {
                $lte: Number(price)
            }
        }

        const allProducts = await products.find(filter)

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            count: allProducts.length,
            data: allProducts
        })
    }
    catch (err) {
        handleError(res, err)
    }
}

// Get all products
// exports.getAllProductsController = async (req, res) => {
//     try {
//         const allProducts = await products.find()

//         res.status(200).json({
//             success: true,
//             message: "Products fetched successfully",
//             count: allProducts.length,
//             data: allProducts
//         })
//     }
//     catch (err) {
//         handleError(res, err)
//     }
// }

// Update product
exports.updateProductController = async (req, res) => {
    try {
        const { id } = req.params
        const { name, description, price, category } = req.body

        const updatedProduct = await products.findByIdAndUpdate(
            id,
            { name, description, price, category },
            { new: true, runValidators: true }
        )

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct
        })
    }
    catch (err) {
        handleError(res, err)
    }
}

// Delete product
exports.deleteProductController = async (req, res) => {
    try {
        const { id } = req.params

        const deletedProduct = await products.findByIdAndDelete(id)

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct
        })
    }
    catch (err) {
        handleError(res, err)
    }
}

// Common error handling
const handleError = (res, err) => {
    if (err.name === "ValidationError" || err.name === "CastError") {
        res.status(400).json({
            success: false,
            message: err.message
        })
    }
    else {
        console.log(err)

        res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}