"use strict";

const { pingHost } = require("../lib/net");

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
}

module.exports = DiagnosticsHandler;
