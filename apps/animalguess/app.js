// Animal Guessing Game - from https://www.espruino.com/Animal+Guessing+Game
// Source: https://github.com/espruino/EspruinoDocs/blob/master/examples/Animal%20Guessing%20Game.js

// The data we use to guess what the animal is
var tree = {
  "No Legs" : "worm",
  "2 Legs" : {
    "No Feathers": "frog",
    "Feathers": "bird",
  },
  "4 Legs" : {
    "Meow": "cat",
    "Woof": "dog",
    "Moo": "cow",
  },
  "6 Legs" : "ant",
  "8 Legs" : "spider"
};

// The button used to start again (BTN3 on Pixl.js, or the only button on others)
var BTNRESTART = global.BTN3 || BTN1;

/* Given a menu item, return a function that
either displays the animal name, or calls 'showMenu'
to display another menu */
function getMenuItem(item) {
  if (typeof item == "string")
    return function() {
      E.showMenu(); // disable menu
      g.clear();
      g.setFontAlign(0,0);
      g.setFontVector(20);
      g.drawString(item, g.getWidth()/2, g.getHeight()/3);
      g.setFontBitmap();
      g.drawString("Press "+(BTNRESTART==BTN1?"the button":"BTN3")+" to start again", g.getWidth()/2, g.getHeight()*3/4);
      g.setFontAlign(-1,-1);
      g.flip();
      // wait a moment so the press that chose this item doesn't restart the game
      setTimeout(function() {
        setWatch(startGame, BTNRESTART, {edge:"rising", debounce:50});
      }, 500);
    };
  else
    return function() {
      showMenu(item);
    };
}

/* Work through a set of guesses, building
and displaying a menu */
function showMenu(items) {
  var menu = {
    "":{"title":"-= Animal Guesser =-"}
  };
  for (var i in items)
    menu[i] = getMenuItem(items[i]);
  E.showMenu(menu);
}

/* At the start of the game start off with
the most basic set of questions */
function startGame() {
  showMenu(tree);
}

startGame();
