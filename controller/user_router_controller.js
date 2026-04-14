import Product from "../model/product.js"
import Cart from "../model/cart.js"


const myObj = await Product.fetchAll()

const mainPage = async (req, res) => {
    console.log(myObj);
    
    res.render("shop/index", {
        page: "Main Page",
        data: myObj
    })
}

const productsPage = async (req, res) => {
   
    res.render("shop/product-list",  {
        page: "Products List",
        data: myObj
    })
}

const detailedProduct = async (req, res) => {
    try {
        const prodId = req.params.productId;
        const products = await Product.fetchAll();

        const foundProduct = products.find(p => {
            return p && p.id && p.id.toString() === prodId.toString();
        });


        if (!foundProduct) {
            console.log("Aranan ID:", prodId);
            console.log("Mevcut Ürünler:", products); 
            return res.status(404).render("error");
        }

        res.render("shop/product-detail", {
            myObj: foundProduct, 
            pageTitle: foundProduct.productName
        });

    } catch (err) {
        console.error("Hata Oluştu:", err);
        res.status(500).send("Sunucu hatası!");
    }
}


const showCart = async (req, res) => {

    const data1 = await Product.fetchAll();
    const card = await Cart.fetchAll();

    const data = data1.map(element => {
        const item = card.find(c => c.id == element.id);
        return {...element, count: item ? item.count : 0, totalPrice: item ? item.price : 0} 
    });

    res.render("shop/cart", {
        data
    })
}

const postToCart = async (req, res) => {
    
    const id = req.params.id
    const myData = await Product.fetchAll()

    const myPrice = myData.find(p => p.id == id).price
    const myProduct = new Cart(id);
    await myProduct.save(id, myPrice); // Artık çalışır

    res.redirect("/cart")

}

export {mainPage, productsPage, detailedProduct, showCart, postToCart}