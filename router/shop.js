import express from "express"
import { mainPage, productsPage, detailedProduct, showCart, postToCart} from "../controller/user_router_controller.js"

const router = express.Router()

router.get("/", mainPage)

router.get("/products", productsPage)

router.get("/products/:productId", detailedProduct);

router.get("/cart", showCart)

router.post("/cart/:id", postToCart)


export default router;