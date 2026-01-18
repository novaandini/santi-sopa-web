const express = require("express")
const BodyParser = require("body-parser")
const mysql = require("mysql2")

const app = express()

// Serve static files from the 'public' directory
// node 
app.use(BodyParser.urlencoded({extended: true}))
app.set("view engine", "ejs")
app.set("views", "views")

app.use(express.static('public'))

const db = mysql.createConnection({
    host: "localhost",
    database: "toko-santi-sopa",
    user: "root",
    password: "andin06"
})

db.connect((err) => {
    if (err) throw err
    console.log("Database terkoneksi..")

    app.get("/", (req, res) => {
        const sql = 'SELECT * FROM produk'
        db.query(sql, (err, result) => {
            res.render("index", { products: result, title: "Daftar Produk | Toko Santi Sopa" })
        })
    })

    // untuk add data
    app.post("http://localhost:8000/tambah", (req, res) => {
        const insertSql = `INSERT INTO produk (nama, harga, stok) VALUES ('${req.body.nama}', '${req.body.harga}', '${req.body.stok}');`
        db.query(insertSql, (err, result) => {
            if (err) throw err
            res.redirect("/")
        })
    })
})

app.listen(8000, () => {
    console.log("server ready..")
})