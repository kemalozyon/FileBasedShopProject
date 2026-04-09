import {writeFile, readFile} from "fs/promises"
import rootPath from "../utils/path.js";
import path from "path";

const myFile = path.join(rootPath, "data", "mydata.json")


class Product {
    constructor(title, price, image, description){
        this.title = title;
        this.price = price;
        this.image = image
        this.description = description

    }

    async save(){
        const products = await Product.fetchAll()

        products.push({
            productName: this.title,
            productPrice: this.price,
            productImage: this.image,
            description: this.description
        })

        await writeFile(myFile, JSON.stringify(products, null, 2), (err) => {
            if(err){
                console.log(err)
            }
        })

    }

    static async fetchAll(){
        try {
            const data = await readFile(myFile, "utf-8", (err) => {
                if(err) console.log(err)
            })

            return JSON.parse(data)
        }
        catch(error){
            console.log(error);
        }

    }
}

export default Product;