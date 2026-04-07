const router = require('express').Router();
const c = require('../../../controllers/userController');
const auth = require('../../../middlewares/auth');

router.post('/users',c.register);
router.post('/users/login',c.login);
router.get('/users/:id',c.getProfile);
router.put('/users/:id',auth,c.update);

module.exports = router;