const path = require("path");

exports.contentPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "updatecontent.html"));
};

exports.theoryPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "updatemessage.html"));
};