"use strict";

const { exec } = require("child_process");

function DiagnosticsHandler() {
    this.ping = (req, res) => {
        const host = req.query.host;
        exec(`ping -c 1 ${host}`, (err, stdout) => {
            if (err) {
                return res.status(500).send("Ping failed");
            }
            return res.type("text/plain").send(stdout);
        });
    };
}

module.exports = DiagnosticsHandler;
