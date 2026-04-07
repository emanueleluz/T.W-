const db = require('../../../config/db');

exports.create = (userId,content)=>{
 return db.execute('INSERT INTO posts (user_id,content) VALUES (?,?)',[userId,content]);
};

exports.getAll = async(page,limit)=>{
 const offset = (page-1)*limit;
 const [rows] = await db.execute('SELECT * FROM posts LIMIT ? OFFSET ?',[limit,offset]);
 return rows;
};

exports.getById = async(id)=>{
 const [rows] = await db.execute('SELECT * FROM posts WHERE id=?',[id]);
 return rows[0];
};

exports.update = (id,userId,content)=>{
 return db.execute('UPDATE posts SET content=? WHERE id=? AND user_id=?',[content,id,userId]);
};

exports.delete = (id,userId)=>{
 return db.execute('DELETE FROM posts WHERE id=? AND user_id=?',[id,userId]);
};