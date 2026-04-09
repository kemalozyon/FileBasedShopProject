import express from "express"
import Product from "../model/product.js"

const router = express.Router()


router.get("/add-product", (req, res) => {
    res.render("addProd")
})


router.post("/add-product", async (req, res) => {
    const body = req.body

    const myObj = new Product(body.productName, body.productPrice, body.productImage, body.description);
    myObj.save()
    console.log(myObj)
    res.redirect("/")
})

export default router;