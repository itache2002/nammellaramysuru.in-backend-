const Event = require('../models/eventModel');
const User = require('../models/userModel');

exports.createEvent = async (req, res) => {
  try {
    // 1. Pass the request body data directly to the model's create function
    const newEvent = await Event.create(req.body);
    res.status(201).json(newEvent);

  } catch (error) {
    console.error('Error in createEvent controller:', error);
    res.status(500).json({ message: 'Server error while creating the event.' });
  }
};


exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.findAll();
    res.status(200).json(events);
  } catch (error) {
    console.error('Error in getAllEvents controller:', error);
    res.status(500).json({ message: 'Server error while retrieving events.' });
  }
};


exports.getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    res.status(200).json(event);      
  } catch (error) {
    console.error('Error in getEventById controller:', error);
    res.status(500).json({ message: 'Server error while retrieving the event.' });
  }
};


exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const eventData = req.body;
    
    const updatedEvent = await Event.updateById(id, eventData);
    
    if (!updatedEvent) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    res.status(200).json(updatedEvent);

  } catch (error) {
    console.error('Error in updateEvent controller:', error);
    res.status(500).json({ message: 'Server error while updating the event.' });
  }
};


exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEvent = await Event.removeById(id);
    
    if (!deletedEvent) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    
    res.status(200).json({ message: 'Event deleted successfully.', event: deletedEvent });
    
  } catch (error) {
    console.error('Error in deleteEvent controller:', error);
    res.status(500).json({ message: 'Server error while deleting the event.' });
  }
};


exports.getCompletedEvents = async (req, res) => {
  try {
    const events = await Event.findCompleted();
    res.status(200).json(events);
  } catch (error) {
    console.error('Error in getCompletedEvents controller:', error);
    res.status(500).json({ message: 'Server error while retrieving completed events.' });
  }
};


exports.getRecommendations = async (req, res) => {
  try {
    // 1. Get user from the 'protect' middleware
    const userId = req.user.id; 

    // 2. Find the user's interests from the database
    const user = await User.findById(userId);
    const userInterests = user.interest;

    // 3. Find events that match the user's interests
    const events = await Event.findRecommendations(userInterests);
    res.status(200).json(events);

  } catch (error) {
    console.error('Error in getRecommendations controller:', error);
    res.status(500).json({ message: 'Server error while retrieving recommendations.' });
  }
};