const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.use(verifyToken, isAdmin);
router.get('/members', adminController.getAllMembers);
router.post('/members/stage', adminController.updateMemberStage);
router.get('/submissions', adminController.getTaskSubmissions);
router.put('/submissions/:submission_id', adminController.validateTask);

// Rute manajemen Task
router.post('/tasks', upload.single('file'), adminController.createTask);
router.get('/tasks', adminController.getTasks);
router.put('/tasks/reorder', adminController.reorderTasks);
router.put('/tasks/:id', upload.single('file'), adminController.updateTask);
router.delete('/tasks/:id', adminController.deleteTask);

// Rute manajemen Stages (Tahapan)
router.get('/stages', adminController.getStages);
router.post('/stages', adminController.createStage);
router.put('/stages/reorder', adminController.reorderStages);
router.put('/stages/:id', adminController.updateStage);
router.delete('/stages/:id', adminController.deleteStage);


module.exports = router;
