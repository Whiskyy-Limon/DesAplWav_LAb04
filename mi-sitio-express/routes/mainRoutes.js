const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

router.get('/', mainController.home);
router.get('/about', mainController.about);

// Contact
router.get('/contact', mainController.contact);
router.post('/contact', mainController.saveContact);

// Admin
router.get('/admin', mainController.admin);

// Pokédex (ejemplo de nueva vista)
router.get('/pokedex', mainController.pokedexList);
router.get('/pokedex/new', mainController.pokedexForm);
router.post('/pokedex', mainController.savePokedex);

module.exports = router;
