const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const CrudModule = require('../utils/crudModule');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Import models
const { Package, Category, Destination, Hotel, User, Booking, Blog, Gallery, Testimonial, Stat, Offer, SiteSettings } = require('../models');

// Package routes
const packageCrud = new CrudModule(Package, ['title', 'description']);
router.get('/packages', packageCrud.getAll.bind(packageCrud));
router.get('/packages/:id', packageCrud.getOne.bind(packageCrud));
router.post('/packages', upload.single('image'), packageCrud.create.bind(packageCrud));
router.put('/packages/:id', upload.single('image'), packageCrud.update.bind(packageCrud));
router.delete('/packages/:id', packageCrud.delete.bind(packageCrud));

// Category routes
const categoryCrud = new CrudModule(Category, ['name', 'description']);
router.get('/categories', categoryCrud.getAll.bind(categoryCrud));
router.get('/categories/:id', categoryCrud.getOne.bind(categoryCrud));
router.post('/categories', categoryCrud.create.bind(categoryCrud));
router.put('/categories/:id', categoryCrud.update.bind(categoryCrud));
router.delete('/categories/:id', categoryCrud.delete.bind(categoryCrud));

// Destination routes
const destinationCrud = new CrudModule(Destination, ['city', 'country']);
router.get('/destinations', destinationCrud.getAll.bind(destinationCrud));
router.get('/destinations/:id', destinationCrud.getOne.bind(destinationCrud));
router.post('/destinations', upload.single('image'), destinationCrud.create.bind(destinationCrud));
router.put('/destinations/:id', upload.single('image'), destinationCrud.update.bind(destinationCrud));
router.delete('/destinations/:id', destinationCrud.delete.bind(destinationCrud));

// Hotel routes
const hotelCrud = new CrudModule(Hotel, ['name', 'address']);
router.get('/hotels', hotelCrud.getAll.bind(hotelCrud));
router.get('/hotels/:id', hotelCrud.getOne.bind(hotelCrud));
router.post('/hotels', upload.single('image'), hotelCrud.create.bind(hotelCrud));
router.put('/hotels/:id', upload.single('image'), hotelCrud.update.bind(hotelCrud));
router.delete('/hotels/:id', hotelCrud.delete.bind(hotelCrud));

// Blog routes
const blogCrud = new CrudModule(Blog, ['title', 'content']);
router.get('/blogs', blogCrud.getAll.bind(blogCrud));
router.get('/blogs/:id', blogCrud.getOne.bind(blogCrud));
router.post('/blogs', upload.single('image'), blogCrud.create.bind(blogCrud));
router.put('/blogs/:id', upload.single('image'), blogCrud.update.bind(blogCrud));
router.delete('/blogs/:id', blogCrud.delete.bind(blogCrud));

// Gallery routes
const galleryCrud = new CrudModule(Gallery, ['title']);
router.get('/galleries', galleryCrud.getAll.bind(galleryCrud));
router.get('/galleries/:id', galleryCrud.getOne.bind(galleryCrud));
router.post('/galleries', upload.single('image'), galleryCrud.create.bind(galleryCrud));
router.put('/galleries/:id', upload.single('image'), galleryCrud.update.bind(galleryCrud));
router.delete('/galleries/:id', galleryCrud.delete.bind(galleryCrud));

// Testimonial routes
const testimonialCrud = new CrudModule(Testimonial, ['name', 'content']);
router.get('/testimonials', testimonialCrud.getAll.bind(testimonialCrud));
router.get('/testimonials/:id', testimonialCrud.getOne.bind(testimonialCrud));
router.post('/testimonials', testimonialCrud.create.bind(testimonialCrud));
router.put('/testimonials/:id', testimonialCrud.update.bind(testimonialCrud));
router.delete('/testimonials/:id', testimonialCrud.delete.bind(testimonialCrud));

// Stat routes
const statCrud = new CrudModule(Stat, ['travelers', 'destinations']);
router.get('/stats', statCrud.getAll.bind(statCrud));
router.get('/stats/:id', statCrud.getOne.bind(statCrud));
router.post('/stats', statCrud.create.bind(statCrud));
router.put('/stats/:id', statCrud.update.bind(statCrud));
router.delete('/stats/:id', statCrud.delete.bind(statCrud));

// Offer routes
const offerCrud = new CrudModule(Offer, ['title', 'description']);
router.get('/offers', offerCrud.getAll.bind(offerCrud));
router.get('/offers/:id', offerCrud.getOne.bind(offerCrud));
router.post('/offers', upload.single('image'), offerCrud.create.bind(offerCrud));
router.put('/offers/:id', upload.single('image'), offerCrud.update.bind(offerCrud));
router.delete('/offers/:id', offerCrud.delete.bind(offerCrud));

// SiteSettings routes (Singleton)
router.get('/site-settings', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create({});
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.put('/site-settings', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create(req.body);
    } else {
      await settings.update(req.body);
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;