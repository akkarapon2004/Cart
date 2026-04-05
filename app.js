const { render } = require('ejs');
const express = require('express');
const path = require('path');

const app = express()
app.set("views", path.join(__dirname, "views"));
app.set('view engine', 'ejs');
const port = 3000;

app.get('/',(req,res) => {
    const product = [
        {id:1, name:"ข้าวผัด", price:45},
        {id:3, name:"ข้าวผัดกะเพรา", price:45},
        {id:2, name:"ข้าวไข่เจียว", price:45},
    ]
    res.render('index', {products: product});
})

app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})