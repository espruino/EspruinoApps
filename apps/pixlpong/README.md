# Pixl.js Multiplayer Pong

Two-player Pong for two [Pixl.js](https://www.espruino.com/Pixl.js) boards, played
over Bluetooth LE using the [BLE UART module](https://www.espruino.com/BLE+UART).

Based on the [Pixl.js Multiplayer Pong](https://www.espruino.com/Pixl.js+Multiplayer+Pong)
example in EspruinoDocs ([source](https://github.com/espruino/EspruinoDocs/blob/master/examples/Pixl.js%20Multiplayer%20Pong.js)).
There's [a video](https://youtu.be/2ehczLgUL-I) showing how it was made.

## Usage

* Install this app on **both** Pixl.js boards, then disconnect from them.
* On one Pixl.js, choose `Wait for connection` from the menu.
* On the other, choose the first Pixl.js from the list of devices (choose `Rescan...` if it isn't listed).
* `BTN1` moves your bat up and `BTN4` moves it down.
* `BTN2` ends the game and goes back to the menu.

The Pixl.js that connected runs the game and sends the ball position to the other one.

If you connect to the waiting Pixl.js from the IDE or App Loader it will
think another player has joined, so press `BTN2` to go back to the menu first.
