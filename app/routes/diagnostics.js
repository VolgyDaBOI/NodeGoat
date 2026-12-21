"use strict";

const { pingHost } = require("../lib/net");
const { fetchText } = require("../lib/files");

const DEFAULT_LOG = "app.log";

function DiagnosticsHandler() {
    this.version = (req, res) => {
        const pkg = require("../../package.json");
        return res.json({
            name: pkg.name,
            version: pkg.version,
            node: process.version,
            uptimeSeconds: Math.round(process.uptime())
        });
    };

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
        const file = String(req.query.file || DEFAULT_LOG);
        fetchText(file, (err, text) => {
            if (err) {
                return res.status(404).send("No such log");
            }
            return res.type("text/plain").send(text);
        });
    };
}

module.exports = DiagnosticsHandler;
