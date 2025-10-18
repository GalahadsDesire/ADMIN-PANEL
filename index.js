const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = 3000;

// connect to PostgreSQL
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "elysianbytes", 
  password: "galahad5216", 
  port: 5432,
});

app.set("view engine", "ejs");
app.set("views", "./views"); 


app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT id, referenceid, phone FROM queue ORDER BY id ASC");
   res.render("admin", { queue: result.rows });

  } catch (err) {
    console.error(err);
    res.send("Error loading admin panel");
  }
});


app.post("/delete/:id", async (req, res) => {
  const id = req.params.id;
  try {
    await pool.query("DELETE FROM queue WHERE id = $1", [id]);
    res.redirect("/adminpanel");
  } catch (err) {
    console.error("Error deleting row:", err);
    res.send("Error deleting row");
  }
});

app.listen(PORT, () => {
  console.log(` panel running at http://localhost:${PORT}/adminpanel`);
});
