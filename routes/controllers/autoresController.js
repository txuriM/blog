import db from "../db/connection.js";

export const getAutores = (req, res) => {
  db.query("SELECT * FROM autores", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};

export const createAutor = (req, res) => {
  const { nombre, email, imagen } = req.body;
  db.query(
    "INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)",
    [nombre, email, imagen],
    (err, result) => {
      if (err) throw err;
      res.json({ id: result.insertId, nombre, email, imagen });
    }
  );
};

export const getAutorPosts = (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT posts.*, autores.nombre, autores.email, autores.imagen
    FROM posts
    INNER JOIN autores ON posts.autor_id = autores.id
    WHERE autores.id = ?
  `;
  db.query(sql, [id], (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};
