const repo = require('../validations/repositories/postRepository');

exports.create = async(req,res)=>{
 await repo.create(req.user.id,req.body.content);
 res.json({msg:'Post criado'});
};

exports.getAll = async(req,res)=>{
 const {page=1,limit=10} = req.query;
 const posts = await repo.getAll(page,limit);
 res.json(posts);
};

exports.getById = async(req,res)=>{
 const post = await repo.getById(req.params.id);
 res.json(post);
};

exports.update = async(req,res)=>{
 await repo.update(req.params.id,req.user.id,req.body.content);
 res.json({msg:'Editado'});
};

exports.delete = async(req,res)=>{
 await repo.delete(req.params.id,req.user.id);
 res.json({msg:'Deletado'});
};