"use strict";

const { execFile } = require("child_process");

const HOSTNAME = /^[A-Za-z0-9.-]{1,253}$/;

function pingHost(host, callback) {
    if (!HOSTNAME.test(host) || host.startsWith("-")) {
        return callback(new Error("Invalid host"));
    }
    return execFile("ping", ["-c", "1", host], callback);
}

module.exports = { pingHost };
