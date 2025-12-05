require("dotenv").config(); //ini wajib ada di atas yaa
const cors = require("cors");
const path = require("path");
// let { fileURLToPath } = require("url");
const express = require("express");
const Controller = require("./controllers/controller");

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", Controller.apiCHat);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
