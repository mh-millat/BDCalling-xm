import express from "express"
import { createProduct, deleteProduct, getProduct, getProductById, getTest, replaceProduct, updateProduct } from "../controller/productController.js"
const Router = express.Router()


Router.get("/test", getTest)

Router.post("/", createProduct)
Router.get("/", getProduct)
Router.get("/:id", getProductById)
Router.patch("/:id", updateProduct)
Router.put("/:id", replaceProduct)
Router.delete("/:id", deleteProduct)


Router.get("/status", (req, res) => {
    res.status(200).json({
        success: true,
        message: "product router is running"
    })
})

export default Router;