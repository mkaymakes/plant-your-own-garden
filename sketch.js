let mouse = [];
let button = [];
let pinkz = [];
let purplez = [];
let yellowz = [];
let x,y;
let water = false;
let pinks = false;
let purples = false;
let yellows = false;
let flowers = [];

function preload () {
  mouse[0] = loadImage('mouse/hand.png')
  mouse[1] = loadImage('mouse/water.png')
  
  button[0] = loadImage('button/photo.png')
  button[1] = loadImage('button/pinkz.png')
  button[2] = loadImage('button/pink0.png')
  button[3] = loadImage('button/purplez.png')
  button[4] = loadImage('button/purple0.png')
  button[5] = loadImage('button/reset.png')
  button[6] = loadImage('button/watering.png')
  button[7] = loadImage('button/watering2.png')
  button[8] = loadImage('button/yellowz.png')
  button[9] = loadImage('button/yellow0.png')
  
  startpage = loadImage('asset/start1.png')
  grass = loadImage('asset/grass.png')
  flowerbed = loadImage('asset/flowerbed.png')
  
  pinkz[0] = loadImage('asset/pink1.png')
  pinkz[1] = loadImage('asset/pink2.png')
  pinkz[2] = loadImage('asset/pink3.png')
  
  purplez[0] = loadImage('asset/purple1.png')
  purplez[1] = loadImage('asset/purple2.png')
  purplez[2] = loadImage('asset/purple3.png')
  
  yellowz[0] = loadImage('asset/yellow1.png')
  yellowz[1] = loadImage('asset/yellow2.png')
  yellowz[2] = loadImage('asset/yellow3.png')
  
}


function setup() {
  createCanvas(windowWidth, windowHeight);
  garden0 = createGraphics(windowWidth, windowHeight);
  garden = createGraphics(windowWidth-200, 400);
  garden.background('#79554800');
  
  cursor('mouse/hand.png');
}

function draw() {

// grass background
  background('#8BC34A');
for (let x=0; x < windowWidth; x += 400 ){
    for (let y = 0; y < windowWidth; y += 400) {
image(grass,x,y,400,400) 
    }
}  
// show flowers
  for(let i = 0; i<flowers.length; i++){
    flowers[i].show();
  }
  
//buttons
  image(button[6],20,100,60,60) 
  image(button[1],20,170,60,60)
  image(button[3],20,240,60,60)
  image(button[8],20,310,60,60)
  image(button[0],20,380,60,60)
  image(button[5],20,450,60,60)

//button change when pressed
  if (pinks==true){
  image(button[2],20,170,60,60);
  }
  if (purples==true){
  image(button[4],20,240,60,60);
  }
  if (yellows==true){
  image(button[9],20,310,60,60);
  }
  
//garden bed
  image(flowerbed,92,92,windowWidth-180,420)
  image(garden,100,100);
  image(garden0,0,0);
  garden0.background('#A1743E00');

//start page
  image(startpage,windowWidth/4,windowHeight/4,500,300);

// starts watering function
  if (water==true){
    watering();
  }
}

//sets watering function
function watering() {
  //watering effect
  garden.noStroke();
  garden.ellipseMode(CENTER)
  garden.fill('rgba(75,118,149,0.02)')
  garden.filter(DILATE, 1);
  garden.blendMode(MULTIPLY);
  
  garden.circle(mouseX+35,mouseY-25,20)
  //watering can
  image(mouse[1],mouseX+20,mouseY,100,80)
    //button change
  image(button[7],20,100,60,60)

}

//sets planting functions
function pinkplant() {
  let plantx = constrain(mouseX,80,windowWidth-140)
  let planty = constrain(mouseY,20,410)
  let pinkr = random(pinkz)
  garden0.image(pinkr,plantx,planty,80,100);
}

function purpleplant() {
  let plantx = constrain(mouseX,80,windowWidth-150)
  let planty = constrain(mouseY,5,385)
  let purpler = random(purplez)
  garden0.image(purpler,plantx,planty,90,120);
}

function yellowplant() {
  let plantx = constrain(mouseX,80,windowWidth-130)
  let planty = constrain(mouseY,10,400)
  let yellowr = random(yellowz)
  garden0.image(yellowr,plantx,planty,60,100);
}

//sets all buttons
function mouseClicked() {

//clears startpage
startpage= loadImage('asset/empty.png')
  
  
//WATERING BUTTON
  if (mouseX > 0 && mouseX < 50 && mouseY > 90 && mouseY < 140) {
     water=true;
     pinks=false;
     purples=false;
     yellows=false;
  }

// PLANTING BUTTONS

  if (pinks==true){
    pinkplant();
  }
  if (mouseX > 0 && mouseX < 30 && mouseY > 160 && mouseY < 210) {
     water=false;
     pinks=true;
     purples=false;
     yellows=false;
    garden.clear();
  }

  if (purples==true){
    purpleplant();
  }
  if (mouseX > 0 && mouseX < 30 && mouseY > 240 && mouseY < 280) {
     water=false;
     pinks=false;
     purples=true;
     yellows=false;
    garden.clear();
  }
  
  if (yellows==true){
    yellowplant();
  }
  if (mouseX > 0 && mouseX < 30 && mouseY > 300 && mouseY < 350) {
     water=false;
     pinks=false;
     purples=false;
     yellows=true;
    garden.clear();
  }

// SAVES IMAGE
  if (mouseX > 0 && mouseX < 50 && mouseY > 380 && mouseY < 420) {
     saveCanvas('mygarden.jpg');
  }

// CLEARS CANVAS
    if (mouseX > 0 && mouseX < 50 && mouseY > 450 && mouseY < 490) {
    saveCanvas('mygarden.jpg');
    garden.clear();
  }
  
  
}



function windowResized () {
  resizeCanvas(windowWidth, windowHeight);
}