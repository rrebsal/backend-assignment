const db = require('../config/db');

const FIELDS = 'user_id, username, email, user_level_id, created_at';

const listAll = async () => {
  const [rows] = await db.query(`SELECT ${FIELDS} FROM Users`);
  return rows;
};

const findByUsername = async username => {
  const [rows] = await db.execute(
    'SELECT user_id, username, password, email, user_level_id FROM Users WHERE username = ?',
    [username]
  );
  return rows[0];
};

const findById = async id => {
  const [rows] = await db.execute(
    `SELECT ${FIELDS} FROM Users WHERE user_id = ?`,
    [id]
  );
  return rows[0];
};

const add = async ({ username, password, email, user_level_id }) => {
  const [result] = await db.execute(
    `INSERT INTO Users (username, password, email, user_level_id)
     VALUES (?, ?, ?, ?)`,
    [username, password, email, user_level_id ?? 2]
  );
  return result.insertId;
};

const update = async (id, { username, email }) => {
  const [result] = await db.execute(
    `UPDATE Users
        SET username = COALESCE(?, username),
            email = COALESCE(?, email)
      WHERE user_id = ?`,
    [username ?? null, email ?? null, id]
  );
  return result.affectedRows;
};

const remove = async id => {
  const [result] = await db.execute('DELETE FROM Users WHERE user_id = ?', [id]);
  return result.affectedRows;
};

module.exports = { listAll, findById, findByUsername, add, update, remove };