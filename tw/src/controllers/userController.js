const service = require('../validations/services/userService');
const repo = require('../validations/repositories/userRepository');

exports.register = async(req,res,next)=>{
 try{
  await service.register(req.body);
  res.json({msg:'Usuário criado'});
 }catch(e){next(e)}
};

exports.login = async(req,res,next)=>{
 try{
  const token = await service.login(req.body.email,req.body.password);
  res.json({token});
 }catch(e){next(e)}
};

exports.getProfile = async(req,res)=>{
 const [user] = await repo.findById(req.params.id);
 res.json(user[0]);
};

exports.update = async(req,res)=>{
 if(req.user.id != req.params.id)
  return res.status(403).json({error:'Proibido'});

 await repo.update(req.params.id,req.body.name,req.body.email);
 res.json({msg:'Atualizado'});
};