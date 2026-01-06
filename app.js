const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

const pageRoutes = require("./routes/page_routes");
const uploadRoutes = require("./routes/upload_routes.js");
const updateRoutes = require("./routes/update_routes");

app.use("/", pageRoutes);
app.use("/pageupload", uploadRoutes);
app.use("/update", updateRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});