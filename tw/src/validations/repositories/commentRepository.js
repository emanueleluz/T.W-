const service=require('../services/userService');

exports.register=async(req,res,next)=>{
 try{await service.register(req.body);res.json({msg:'criado'})}
 catch(e){next(e)}
};

exports.login=async(req,res,next)=>{
 try{const t=await service.login(req.body.email,req.body.password);res.json({token:t})}
 catch(e){next(e)}
};

exports.getProfile=async(req,res,next)=>{
 try{const [u]=await require('./userRepository').findById(req.params.id);res.json(u[0])}
 catch(e){next(e)}
};

exports.update=async(req,res,next)=>{
 if(req.user.id!=req.params.id) return res.status(403).json({error:'proibido'});
 await require('./userRepository').update(req.params.id,req.body.name,req.body.email);
 res.json({msg:'atualizado'});
};