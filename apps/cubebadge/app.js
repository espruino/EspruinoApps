// Rotating Cube name badge - from https://www.espruino.com/Pixl.js+Cube+Badge
// Source: https://github.com/espruino/EspruinoDocs/blob/master/examples/Pixl.js%20Cube%20Badge.js
// Text is set by custom.html, which writes CUBEBADGE into .boot0

var BADGE = global.CUBEBADGE || {};
var LINES = BADGE.lines || ["Your","Name"];
var FOOTER = (BADGE.footer!==undefined) ? BADGE.footer : "-- Espruino --";

// The background image (which we pre-render)
var background;
// rotation
var rx = 0, ry = 0;

// pre-render the background image
function createBackground() {
  require("Font8x16").add(Graphics);
  g.clear();
  g.setFont8x16();
  g.drawString(LINES[0]||"",0,5);
  g.drawString(LINES[1]||"",0,22);
  g.drawString(FOOTER,0,48);
  g.setFontBitmap();
  background = new Uint8Array(g.buffer.length);
  background.set(new Uint8Array(g.buffer));
}

// Draw the cube at rotation rx and ry
function draw() {
  // precalculate sin&cos for rotations
  var rcx=Math.cos(rx), rsx=Math.sin(rx);
  var rcy=Math.cos(ry), rsy=Math.sin(ry);
  // Project 3D into 2D
  function p(x,y,z) {
    var t;
    t = x*rcy + z*rsy;
    z = z*rcy - x*rsy;
    x=t;
    t = y*rcx + z*rsx;
    z = z*rcx - y*rsx;
    y=t;
    z += 4;
    return [100 + 40*x/z, 32 + 32*y/z];
  }

  var a,b;
  // -z
  a = p(-1,-1,-1);
  b = p(1,-1,-1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(1,1,-1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  b = p(-1,1,-1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(-1,-1,-1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  // z
  a = p(-1,-1,1);
  b = p(1,-1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(1,1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  b = p(-1,1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(-1,-1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  // edges
  a = p(-1,-1,-1);
  b = p(-1,-1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(1,-1,-1);
  b = p(1,-1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(1,1,-1);
  b = p(1,1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
  a = p(-1,1,-1);
  b = p(-1,1,1);
  g.drawLine(a[0],a[1],b[0],b[1]);
}

function step() {
  // reset the contents of the graphics to
  // our pre-rendered name
  new Uint8Array(g.buffer).set(background);
  // change rotation
  rx += 0.1;
  ry += 0.1;
  draw();
  // update the whole display
  g.flip(true);
}

// pre-render the background image
createBackground();
// Start animation at 5fps (for reasonable battery life!)
setInterval(step,200);
