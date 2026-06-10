const Product = require("../models/productModel");
//business logic
const getProducts = async (req, res) => {
    try {
        const allProducts = await Product.find();

        if (!allProducts || allProducts.length === 0) {
            res.status(404).json({
                success: false,
                message: "There is no product found"
            })

        }
        //if we have products
        res.status(200).json({
            success: true,
            products: allProducts,
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}

const createProduct = async (re, res) => {
    try {
        const { name, price, description, category } = req.body;
        const newProduct = new Product({ name, price, description, category });
        await newProduct.save(); // save the new product to database  
        res.status(200).json({
            product: newProduct   // send the new product as response
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: " Internal Server Error"
        });
    }
}

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;           // get the data from database by id and update the data
        const { name, price, description, category } = req.body;   // get the data from body and update the data in database
        const updatedProduct = await Product.findByIdAndUpdate(id, { name, description, price, category }, { new: true });  // new: true is
        //  used to return the updated product
        if (!updatedProduct) {
            res.json({

                message: "Product not found"
            })
        }

        res.status(200).json({
            product: updatedProduct
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })

    }
}

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            res.json({
                success: false,
                message: "Product not found,can't delete"
            })
        }
        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}


module.exports = { getProducts, createProduct, updateProduct, deleteProduct }