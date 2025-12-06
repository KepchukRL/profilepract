const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

router.get('/', usersController.showCreateProfile);
router.post('/create-profile', usersController.upload, usersController.createProfile);
router.get('/profile/:id', usersController.showProfile);
router.get('/edit-profile/:id', usersController.editProfile);
router.post('/update-profile/:id', usersController.upload, usersController.updateProfile);

module.exports = router;