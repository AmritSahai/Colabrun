const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the static site (index.html, styles.css, script.js) from this folder.
app.use(express.static(__dirname));

// Fallback: send index.html for any unmatched route (single-page site).
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`ColabRun running at http://localhost:${PORT}`);
});
