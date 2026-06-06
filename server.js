const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcryptjs");

const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));


// Register
app.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword =
        await bcrypt.hash(password, 10);

    const sql =
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(
        sql,
        [name, email, hashedPassword],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "User already exists"
                });
            }

            res.json({
                message: "Registration Successful!"
            });
        }
    );
});


// Login
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (result.length === 0) {
            return res.json({
                message: "User not found"
            });
        }

        const user = result[0];

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isMatch) {
            return res.json({
                message: "Wrong Password"
            });
        }

        res.json({
            message: "Login Successful!"
        });
    });
});


// Get Products
app.get("/products", (req, res) => {

    db.query(
        "SELECT * FROM products",
        (err, result) => {

            res.json(result);
        }
    );
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(
        `Server running on port ${PORT}`
    );
});