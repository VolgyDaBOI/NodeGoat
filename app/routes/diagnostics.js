"use strict";

const fs = require("fs");
const path = require("path");
const { pingHost } = require("../lib/net");

const LOG_DIR = path.join(__dirname, "../../logs");

function DiagnosticsHandler() {
    this.ping = (req, res) => {
        const host = String(req.query.host || "").trim();
        if (host.length === 0 || host.length > 253) {
            return res.status(400).send("Invalid host");
        }
        pingHost(host, (err, stdout) => {
            if (err) {
                return res.status(500).send("Ping failed");
            }
            return res.type("text/plain").send(stdout);
        });
    };

    this.log = (req, res) => {
        const name = String(req.query.name || "app.log");
        fs.readFile(path.join(LOG_DIR, name), "utf8", (err, text) => {
            if (err) {
                return res.status(404).send("No such log");
            }
            return res.type("text/plain").send(text);
        });
    };
}

module.exports = DiagnosticsHandler;
