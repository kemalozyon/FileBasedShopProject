import rootPath from "../utils/path.js"
import path from "path"
import { appendFile } from "fs/promises"

const file_path = path.join(rootPath, "log", "logFile.txt")

const write_log = async (req, res, next) => {
    const url = req.originalURL;
    const content = "Time: " + new Date().toISOString() + " | " + "URL: "+ url + "\n"
    await appendFile(file_path, content, (err) => {
        if (err) {
            console.log(err)
        }
    })
    next()
}

export { write_log };