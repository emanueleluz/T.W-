const repo = require('../../../repositories/postRepository');

exports.create = async (userId, content) => {
  return repo.create(userId, content);
};

exports.getAll = async (page, limit) => {
  return repo.getAll(page, limit);
};

exports.getById = async (id) => {
  const post = await repo.getById(id);
  if (!post) throw new Error('Post não encontrado');
  return post;
};

exports.update = async (id, userId, content) => {
  const result = await repo.update(id, userId, content);

  if (result[0].affectedRows === 0) {
    throw new Error('Você não pode editar este post');
  }

  return result;
};

exports.delete = async (id, userId) => {
  const result = await repo.delete(id, userId);

  if (result[0].affectedRows === 0) {
    throw new Error('Você não pode deletar este post');
  }

  return result;
};