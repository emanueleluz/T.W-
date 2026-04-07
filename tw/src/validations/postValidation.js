const Joi = require('joi');

// RF05 – Criar post
exports.create = Joi.object({
  content: Joi.string()
    .min(1)
    .max(500)
    .required()
    .messages({
      'string.empty': 'O conteúdo não pode ser vazio',
      'string.min': 'O post deve ter pelo menos 1 caractere',
      'string.max': 'O post deve ter no máximo 500 caracteres',
      'any.required': 'O conteúdo é obrigatório'
    })
});

// – Atualizar post
exports.update = Joi.object({
  content: Joi.string()
    .min(1)
    .max(500)
    .required()
});