const express = require("express")
const port = 3000

const app = express()

app.get("/", (req, res) => {
    res.send("Hello from node");
})

app.listen(port, () => {
    console.log("server is live at port 3000");
})