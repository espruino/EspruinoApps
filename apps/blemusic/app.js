// Bluetooth music control - from https://www.espruino.com/BLE+Music+Control
// Source: https://github.com/espruino/EspruinoDocs/blob/master/tutorials/BLE%20Music%20Control.md
//
// Short press: play/pause, long press (>0.3s): next track

var controls = require("ble_hid_controls");
NRF.setServices(undefined, { hid : controls.report });

// Flash an LED if this device has it
function flash(led) {
  if (led) digitalPulse(led,1,100);
}

setWatch(function(e) {
  var len = e.time - e.lastTime;
  if (len > 0.3) {
    flash(global.LED1);
    // HID commands throw an error if we're not connected
    // to a device as a keyboard - so ignore them
    try { controls.next(); } catch (err) { }
  } else {
    flash(global.LED2);
    try { controls.playpause(); } catch (err) { }
  }
}, BTN, { edge:"falling",repeat:true,debounce:50});
