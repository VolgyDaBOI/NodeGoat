"use strict";

const { exec } = require("child_process");

function pingHost(host, callback) {
    exec(`ping -c 1 ${host}`, callback);
}

module.exports = { pingHost };
