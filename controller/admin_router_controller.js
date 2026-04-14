import Product from "../model/product.js"


const add_product = (req, res) => {
    res.render("admin/addProd")
}

const postProduct = async (req, res) => {
    const body = req.body

    const myObj = new Product(body.title, body.price, body.image, body.description);
    myObj.save()
    console.log(myObj)
    res.redirect("/")
}

const showProduct =  async (req, res) => {

    const data = await Product.fetchAll();

    res.render("admin/products", {data})
}

const openEditForm =  async (req, res) => {
    const data = await Product.fetchAll();
    const id = req.params.id;

    const myProduct = data.find( d => d.id == id);

    res.render("admin/edit-product", {data: myProduct})
}

const editProduct =  (req, res) => {
    const updatedValues = req.body;
    const id = req.params.id;
    console.log(updatedValues);
    
    const newValue = new Product(updatedValues.title, updatedValues.price, updatedValues.image, updatedValues.description)

    newValue.editValue(id, newValue)

    res.redirect("/")

}

const deleteProduct = async (req, res) => {
    const id = req.params.id
    await Product.deleteValue(id)
    res.redirect("/admin/products")
}


export {add_product, postProduct, showProduct, openEditForm, editProduct, deleteProduct}