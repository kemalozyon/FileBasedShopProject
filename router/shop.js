import express from "express"
import Product from "../model/product.js"
import Cart from "../model/cart.js"

const router = express.Router()
    const myObj = await Product.fetchAll()



router.get("/", async (req, res) => {
    console.log(myObj);
    
    res.render("shop/index", {
        page: "Main Page",
        data: myObj
    })
})

router.get("/products", async (req, res) => {
   
    res.render("shop/product-list",  {
        page: "Products List",
        data: myObj
    })
})


router.get("/products/:productId", async (req, res) => {
    try {
        const prodId = req.params.productId;
        const products = await Product.fetchAll();

        // Daha güvenli bir arama:
        const foundProduct = products.find(p => {
            // Eğer p yoksa veya p.id undefined ise bu ürünü atla
            return p && p.id && p.id.toString() === prodId.toString();
        });

        // Eğer ürün hala bulunamadıysa (undefined ise)
        if (!foundProduct) {
            console.log("Aranan ID:", prodId);
            console.log("Mevcut Ürünler:", products); // Debug için terminale bak
            return res.status(404).render("error");
        }

        // EJS'ye gönderirken İSİMLERE DİKKAT:
        // EJS'de "myObj" kullanıyorsan buradaki sol taraf da "myObj" olmalı
        res.render("shop/product-detail", {
            myObj: foundProduct, 
            pageTitle: foundProduct.productName
        });

    } catch (err) {
        console.error("Hata Oluştu:", err);
        res.status(500).send("Sunucu hatası!");
    }
});



router.get("/cart", async (req, res) => {

    const data1 = await Product.fetchAll();
    const card = await Cart.fetchAll();

    const data = data1.map(element => {
        const item = card.find(c => c.id == element.id);
        return {...element, count: item ? item.count : 0, totalPrice: item ? item.price : 0} 
    });

    res.render("shop/cart", {
        data
    })
})

router.post("/cart/:id", async (req, res) => {
    
    const id = req.params.id
    const myData = await Product.fetchAll()

    const myPrice = myData.find(p => p.id == id).price
    const myProduct = new Cart(id);
    await myProduct.save(id, myPrice); // Artık çalışır

    res.redirect("/cart")

})


router.get("/checkout", (req, res) => {

})

export default router;