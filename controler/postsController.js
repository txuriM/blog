import db from "../db/connection.js";

export const getPosts = (req, res) => {
  const sql = `
    SELECT posts.*, autores.nombre AS autor_nombre, autores.email AS autor_email, autores.imagen AS autor_imagen
    FROM posts
    INNER JOIN autores ON posts.autor_id = autores.id
  `;
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
};

export const createPost = (req, res) => {
  const { titulo, descripcion, categoria, autor_id } = req.body;
  db.query(
    "INSERT INTO posts (titulo, descripcion, categoria, autor_id) VALUES (?, ?, ?, ?)",
    [titulo, descripcion, categoria, autor_id],
    (err, result) => {
      if (err) throw err;
      res.json({ id: result.insertId, titulo, descripcion, categoria, autor_id });
    }
  );
};
