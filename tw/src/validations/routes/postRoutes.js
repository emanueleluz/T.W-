const router = require('express').Router();
const c = require('../../../controllers/postController');
const extra = require('../controllers/commentController');
const auth = require('../../../middlewares/auth');

router.get('/posts',c.getAll);
router.get('/posts/:id',c.getById);
router.post('/posts',auth,c.create);
router.put('/posts/:id',auth,c.update);
router.delete('/posts/:id',auth,c.delete);

router.post('/posts/:id/comments',auth,extra.comment);
router.get('/posts/:id/comments',extra.getComments);
router.delete('/comments/:id',auth,extra.deleteComment);

router.post('/posts/:id/like',auth,extra.like);
router.delete('/posts/:id/like',auth,extra.unlike)
;
const validate = require('../middlewares/validate');
const postValidation = require('../postValidation');

router.post('/posts', auth, validate(postValidation.create), c.create);

router.put('/posts/:id', auth, validate(postValidation.update), c.update);

module.exports = router;