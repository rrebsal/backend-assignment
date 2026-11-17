const db = require('../config/db');

const listAll = async () => {
  const [rows] = await db.query(
    'SELECT * FROM MediaItems ORDER BY created_at DESC'
  );
  return rows;
};

const findById = async id => {
  const [rows] = await db.execute(
    'SELECT * FROM MediaItems WHERE media_id = ?',
    [id]
  );
  return rows[0];
};

const add = async ({ user_id, filename, filesize, media_type, title, description }) => {
  const [result] = await db.execute(
    `INSERT INTO MediaItems
       (user_id, filename, filesize, media_type, title, description)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [user_id, filename, filesize, media_type, title, description ?? '']
  );
  return result.insertId;
};

const update = async (id, { title, description }) => {
  const [result] = await db.execute(
    `UPDATE MediaItems
        SET title = COALESCE(?, title),
            description = COALESCE(?, description)
      WHERE media_id = ?`,
    [title ?? null, description ?? null, id]
  );
  return result.affectedRows;
};

const remove = async id => {
  const [result] = await db.execute(
    'DELETE FROM MediaItems WHERE media_id = ?',
    [id]
  );
  return result.affectedRows;
};

module.exports = { listAll, findById, add, update, remove };