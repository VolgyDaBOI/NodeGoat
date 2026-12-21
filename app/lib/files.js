"use strict";

const fs = require("fs");
const path = require("path");

const BASE = path.join(__dirname, "../../logs");

function fetchText(file, callback) {
    if (file.includes("..\\")) {
        return callback(new Error("Invalid file"));
    }
    return fs.readFile(path.join(BASE, file), "utf8", callback);
}

module.exports = { fetchText };
