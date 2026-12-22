const { randomBytes } = require("crypto");

const sessionToken = randomBytes(32).toString("hex");

module.exports = { sessionToken };
