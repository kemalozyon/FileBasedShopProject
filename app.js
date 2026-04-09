import express from "express"
import {write_log} from "./controller/app_controller.js"
//Router Import
import shopRouter from "./router/shop.js"
import adminRouter from "./router/add-admin.js"
import rootPath from "./utils/path.js"
import path from "path"
import bodyParser from "body-parser"


const PORT = 3000

const app = express()

app.set("view engine", "ejs")
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json())
app.use("/", await write_log)


app.use(shopRouter);
app.use("/admin", adminRouter)
app.use(express.static(path.join(rootPath, "public")))

app.use("/", (req, res, next) => {
    const urlName = req.originalUrl;
    res.render("error", {
        urlName
    })
})



app.listen(PORT, "localhost", () => {
    console.log(`Server started at http://localhost:${PORT}`);
})