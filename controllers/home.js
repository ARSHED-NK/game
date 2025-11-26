exports.home = (req, res) => {
   return res.render('home');
}

exports.game1 = (req, res) => {
   return res.render('games/game'); 
}

exports.game2 = (req, res) => {
   return res.render('games/puzzles'); 
}



