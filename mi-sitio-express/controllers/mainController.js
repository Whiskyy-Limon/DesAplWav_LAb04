// "Base de datos" en memoria
const messages = [];
const pokedex = [];
let nextId = 1;

const home = (req, res) => {
  res.render('home', { title: 'Inicio' });
};

const about = (req, res) => {
  res.render('about', { title: 'Acerca de' });
};

const contact = (req, res) => {
  res.render('contact', { title: 'Contacto' });
};

const saveContact = (req, res) => {
  const { nombre, email, mensaje } = req.body;
  messages.push({ nombre, email, mensaje, fecha: new Date().toLocaleString() });
  console.log('Mensaje recibido:', { nombre, email, mensaje });
  res.redirect('/admin');
};

const admin = (req, res) => {
  res.render('admin', { title: 'Admin', messages, pokedex });
};

// Pokédex: formulario, guardado y listado (5 campos mínimos)
const pokedexList = (req, res) => {
  res.render('pokedex', { title: 'Pokédex', pokedex });
};

const pokedexForm = (req, res) => {
  res.render('newPokemon', { title: 'Agregar Pokémon' });
};

const savePokedex = (req, res) => {
  const { nombre, tipo, altura, peso, descripcion } = req.body;
  pokedex.push({ id: nextId++, nombre, tipo, altura, peso, descripcion });
  console.log('Pokémon agregado:', { nombre, tipo, altura, peso, descripcion });
  res.redirect('/pokedex');
};

module.exports = {
  home,
  about,
  contact,
  saveContact,
  admin,
  pokedexList,
  pokedexForm,
  savePokedex
};
