const pool = require("../../config/db");

// Get all users
const findAll = async () => {
  const [rows] = await pool.query("SELECT * FROM users");
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

const create = async (userData) => {
  const { username, password_hash } = userData;
  const [result] = await pool.query(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)",
    [username, password_hash]
  );
  return { id: result.insertId, username };
};

const updateById = async (id, userData) => {
  const { username } = userData;
  const [result] = await pool.query(
    "UPDATE users SET username = ? WHERE id = ?",
    [username, id]
  );
  return result.affectedRows > 0;
};

const deleteById = async (id) => {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
};

const findByUsername = async (username) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE username = ?", [
    username,
  ]);
  return rows[0];
};

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
  findByUsername,
};
