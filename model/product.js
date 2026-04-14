import {writeFile, readFile} from "fs/promises"
import rootPath from "../utils/path.js";
import path from "path";
import { v4 as uuidv4} from "uuid";
import { write } from "fs";

const myFile = path.join(rootPath, "data", "mydata.json")


class Product {
    constructor(title, price, image, description){
        this.title = title;
        this.price = price;
        this.image = image
        this.description = description
}

    static async deleteValue(id){
        const products = await Product.fetchAll();
        
        const result = products.filter(p => p.id !== id)

        await writeFile(myFile, JSON.stringify(result, null, 2), (err) => {
            if(err){
                console.log(err);
            }
        })

    }

    async save(){
        const products = await Product.fetchAll()
        const id = uuidv4();
        products.push({
            id: id,
            title: this.title,
            price: this.price,
            image: this.image,
            description: this.description
        })

        await writeFile(myFile, JSON.stringify(products, null, 2), (err) => {
            if(err){
                console.log(err)
            }
        })

    }

     async editValue(id, updatedValue){
        try{
            const product = await Product.fetchAll()

            const index = product.findIndex(p => p.id == id);

            if(index === -1 ){
                console.log("There is no item in this id");
                
                return null;
            }

            product[index] = {
                id: id, ...updatedValue
            }
            await writeFile(myFile, JSON.stringify(product, null, 2), (err) => {
                if(err) {
                    console.log(err);
                }
            })

        }catch (err){
            console.log(err);
            
        }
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