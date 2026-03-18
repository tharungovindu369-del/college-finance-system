const branchModel = require("../models/branchModel");

const getAllBranches = (req, res) => {
  branchModel.getBranches((err, results) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(results);
    }
  });
};

module.exports = { getAllBranches };