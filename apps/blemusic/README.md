# Bluetooth Music Control

Turns your Espruino device into a Bluetooth LE media remote, using
[Bluetooth HID](https://www.espruino.com/BLE+Keyboard).

Based on the [BLE Music Control](https://www.espruino.com/BLE+Music+Control)
tutorial in EspruinoDocs ([source](https://github.com/espruino/EspruinoDocs/blob/master/tutorials/BLE%20Music%20Control.md)).

## Usage

* Install the app, then disconnect from the device.
* Pair the device with your phone or computer from its Bluetooth settings.
  If you'd paired with it before installing this app, remove it from the
  list of paired devices first and pair again, so the new HID service is found.
* A **short press** of the button plays or pauses.
* A **long press** (more than 0.3s) skips to the next track.

On Puck.js, the red LED flashes for 'next' and the green LED for 'play/pause'.
