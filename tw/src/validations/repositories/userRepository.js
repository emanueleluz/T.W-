const db = require('../../../config/db');

exports.create = (name,email,password)=>{
 return db.execute(
  'INSERT INTO users (name,email,password) VALUES (?,?,?)',
  [name,email,password]
 );
};

exports.findByEmail = (email)=>{
 return db.execute('SELECT * FROM users WHERE email=?',[email]);
};

exports.findById = (id)=>{
 return db.execute('SELECT id,name,email FROM users WHERE id=?',[id]);
};

exports.update = (id,name,email)=>{
 return db.execute('UPDATE users SET name=?,email=? WHERE id=?',[name,email,id]);
};