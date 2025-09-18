const express = require('express');
const router = express.Router();
const controller = require('../controllers/taskController');

router.get('/', controller.getAllTasks);
router.get('/search', controller.searchTasks);
router.get('/:id', controller.getTaskById);
router.post('/', controller.createTask);
router.put('/:id', controller.updateTask);
router.patch('/:id/status', controller.updateStatus);
router.delete('/:id', controller.deleteTask);

module.exports = router;
