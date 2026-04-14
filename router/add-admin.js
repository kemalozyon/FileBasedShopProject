import express from "express"
import Product from "../model/product.js"

const router = express.Router()


router.get("/add-product", (req, res) => {
    res.render("admin/addProd")
})


router.post("/add-product", async (req, res) => {
    const body = req.body

    const myObj = new Product(body.title, body.price, body.image, body.description);
    myObj.save()
    console.log(myObj)
    res.redirect("/")
})

router.get("/products", async (req, res) => {

    const data = await Product.fetchAll();

    res.render("admin/products", {data})
})

router.get("/edit-product/:id", async (req, res) => {
    const data = await Product.fetchAll();
    const id = req.params.id;

    const myProduct = data.find( d => d.id == id);

    res.render("admin/edit-product", {data: myProduct})
})

router.post("/edit-product/:id", (req, res) => {
    const updatedValues = req.body;
    const id = req.params.id;
    console.log(updatedValues);
    
    const newValue = new Product(updatedValues.title, updatedValues.price, updatedValues.image, updatedValues.description)

    newValue.editValue(id, newValue)

    res.redirect("/")

})

router.get("/delete-product/:id", async (req, res) => {
    const id = req.params.id
    await Product.deleteValue(id)
    res.redirect("/admin/products")
})

export default router;