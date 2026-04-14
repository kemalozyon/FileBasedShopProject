import { writeFile, readFile } from "fs/promises";
import rootPath from "../utils/path.js";
import path from "path";
import { log } from "console";

const file = path.join(rootPath, "data", "cart.json");

class Cart {
    constructor(id){
        this.id = id
    }

    static async fetchAll(){
        try{
            const data = await readFile(file, "utf-8")
            return JSON.parse(data)
        }catch(err){
            console.log(err);
            return []
        }
    }


    async save(id, price){
        const data = await Cart.fetchAll();
        const index = data.findIndex(d => d.id == id)

        console.log("index", index);
                
        if(index == -1){
            data.push({
                id: id,
                count: 1,
                price: price
            });
            
            await writeFile(file, JSON.stringify(data, null, 2))

            return
        }
        
        let myCount = data[index].count
        myCount++
        const myPrice = price * myCount
        data[index] = {
            id: id,
            count: myCount,
            price: myPrice
        };

        console.log(data);
        
        await writeFile(file, JSON.stringify(data, null, 2))


    }
}

export default Cart;