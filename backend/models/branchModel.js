const db = require("../config/db");

const getBranches = (callback) => {
  db.query("SELECT * FROM branches", callback);
};

module.exports = { getBranches };