const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const { verifyToken } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.use(verifyToken);
router.get('/profile', memberController.getProfile);
router.put('/profile', memberController.updateProfile);
router.get('/tasks', memberController.getTasks);
router.post('/tasks/upload', upload.single('file'), memberController.uploadTask);

module.exports = router;
