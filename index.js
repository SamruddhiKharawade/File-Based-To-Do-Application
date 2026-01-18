const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');

/* HOME */
app.get("/", function (req, res) {
    fs.readdir("./files", function (err, files) {
        if (err) {
            console.log(err);
            return res.render("index", { files: [] });
        }
        res.render("index", { files: files });
    });
});

/* CREATE TASK */
app.post("/create", function (req, res) {
    const title = req.body.title;
    const details = req.body.details;

    fs.writeFile(`./files/${title}.txt`, details, function (err) {
        if (err) console.log(err);
        res.redirect("/");
    });
});

/* READ TASK */
app.get("/read/:filename", function (req, res) {
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function (err, data) {
        if (err) return res.redirect("/");
        res.render("read", {
            title: req.params.filename.replace(".txt", ""),
            details: data
        });
    });
});

app.listen(3000, function () {
    console.log("Server is running on port 3000");
});
