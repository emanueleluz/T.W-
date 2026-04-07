const db = require('../../config/db');

exports.comment = (req,res)=>{
 db.execute(
  'INSERT INTO comments (user_id,post_id,content) VALUES (?,?,?)',
  [req.user.id,req.params.id,req.body.content]
 );
 res.json({msg:'Comentado'});
};

exports.getComments = async(req,res)=>{
 const [rows] = await db.execute('SELECT * FROM comments WHERE post_id=?',[req.params.id]);
 res.json(rows);
};

exports.deleteComment = (req,res)=>{
 db.execute('DELETE FROM comments WHERE id=? AND user_id=?',[req.params.id,req.user.id]);
 res.json({msg:'Deletado'});
};

exports.like = (req,res)=>{
 db.execute('INSERT IGNORE INTO likes (user_id,post_id) VALUES (?,?)',[req.user.id,req.params.id]);
 res.json({msg:'Curtido'});
};

exports.unlike = (req,res)=>{
 db.execute('DELETE FROM likes WHERE user_id=? AND post_id=?',[req.user.id,req.params.id]);
 res.json({msg:'Descurtido'});
};