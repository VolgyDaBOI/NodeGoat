"use strict";

const fs = require("fs");
const path = require("path");

const LOG_DIR = path.join(__dirname, "../../logs");

function readLog(name, callback) {
    if (name.length > 200) {
        return callback(new Error("Log name too long"));
    }
    return fs.readFile(path.join(LOG_DIR, name), "utf8", callback);
}

module.exports = { readLog };
