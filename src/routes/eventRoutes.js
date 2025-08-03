const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const uploadController = require('../controllers/uploadController');


//for getting events history
router.get('/history/completed', protect, eventController.getCompletedEvents);
//for recc for you
router.get('/recommendations/for-you', protect, eventController.getRecommendations);
//for uploading the image
router.post('/upload', uploadController.uploadImage);

// for reading all events
router.get('/', eventController.getAllEvents);
//for reading a event with id
router.get('/:id', eventController.getEventById);
//for updating [protected]
router.put('/:id', protect, eventController.updateEvent);
//for deleting [protected]
router.delete('/:id',protect,eventController.deleteEvent);

// Defines the route for creating a new event [protected]
router.post('/', protect, eventController.createEvent);

module.exports = router;