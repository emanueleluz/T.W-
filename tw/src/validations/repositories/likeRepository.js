const db = require('../../../config/db');

// RF13 – Curtir post
exports.like = (userId, postId) => {
  return db.execute(
    'INSERT INTO likes (user_id, post_id) VALUES (?, ?)',
    [userId, postId]
  );
};

// RF14 – Remover curtida
exports.unlike = (userId, postId) => {
  return db.execute(
    'DELETE FROM likes WHERE user_id = ? AND post_id = ?',
    [userId, postId]
  );
};

// Verificar se já curtiu (regra importante)
exports.findLike = (userId, postId) => {
  return db.execute(
    'SELECT * FROM likes WHERE user_id = ? AND post_id = ?',
    [userId, postId]
  );
};