const express = require('express');
const { home, game1,game2} = require('../controllers/home');

 const router = express.Router();

     router
       .route('/')
       .get(home)

        router
           .route('/game')
           .get(game1)
         
             router
           .route('/puzzles')
           .get(game2)

 module.exports = router;