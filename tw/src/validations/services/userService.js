const repo = require('../repositories/userRepository');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async(data)=>{
 const hash = await bcrypt.hash(data.password,10);
 return repo.create(data.name,data.email,hash);
};

exports.login = async(email,password)=>{
 const [rows] = await repo.findByEmail(email);
 const user = rows[0];

 if(!user) throw new Error('Usuário não existe');

 const valid = await bcrypt.compare(password,user.password);
 if(!valid) throw new Error('Senha inválida');

 return jwt.sign({id:user.id}, process.env.JWT_SECRET);
};