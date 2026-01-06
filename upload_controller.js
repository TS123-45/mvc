const path = require("path");

exports.pdfPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "uploadpdf.html"));
};

exports.jpgPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "uploadjpg.html"));
};