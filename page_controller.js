const path = require("path");

exports.loginPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "login.html"));
};

exports.homePage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "home.html"));
};

exports.contactPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "contact.html"));
};

exports.aboutPage = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "about.html"));
};

exports.pdfUploadPage = (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "views", "uploadpdf.html")
  );
};

exports.jpgUploadPage = (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "views", "uploadjpg.html")
  );
};

exports.updateContentPage = (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "views", "updatecontent.html")
  );
};

exports.updateTheoryPage = (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "views", "updatemessage.html")
  );
};