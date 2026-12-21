"use strict";

const fs = require("fs");
const path = require("path");

const BASE = path.join(__dirname, "../../logs");
const LOG_NAME = /^[A-Za-z0-9_-]{1,64}\.log$/;

function fetchText(file, callback) {
    if (!LOG_NAME.test(file)) {
        return callback(new Error("Invalid file"));
    }
    return fs.readFile(path.join(BASE, file), "utf8", callback);
}

module.exports = { fetchText };
