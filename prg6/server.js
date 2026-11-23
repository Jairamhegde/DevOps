const express = require("express")
const port = 3000

const app = express()

app.get("/", (req, res) => {
    res.send('hello from doc hub');
})

app.listen(port, () => {
    console.log(`running at port number ${port}`);
})