import express from "express"
import Product from "../model/product.js"

const router = express.Router()




router.get("/", async (req, res) => {
    const myObj = await Product.fetchAll()
    res.render("main", {
        page: "Main Page",
        data: myObj
    })
})


export default router;