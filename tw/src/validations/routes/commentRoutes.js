const router = require('express').Router();
const controller = require('../controllers/commentController');
const auth = require('../../../middlewares/auth');

//  – Criar comentário
router.post('/posts/:id/comments', auth, controller.comment);

//  – Listar comentários de um post
router.get('/posts/:id/comments', controller.getComments);

//– Deletar comentário (somente autor)
router.delete('/comments/:id', auth, controller.deleteComment);

module.exports = router;