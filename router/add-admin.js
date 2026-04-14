import express from "express"
import { add_product, deleteProduct, editProduct, openEditForm, postProduct, showProduct } from "../controller/admin_router_controller.js"

const router = express.Router()

router.get("/add-product", add_product)

router.post("/add-product", postProduct)

router.get("/products", showProduct)

router.get("/edit-product/:id", openEditForm)

router.post("/edit-product/:id", editProduct)

router.get("/delete-product/:id", deleteProduct)

export default router;