const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Example players
let players = [
  { name: "Ronaldo", x:100, y:400, vx:0, vy:0, color:"yellow", superKey:"1" },
  { name: "Messi", x:200, y:400, vx:0, vy:0, color:"cyan", superKey:"2" },
  { name: "Mbappé", x:300, y:400, vx:0, vy:0, color:"red", superKey:"3" },
  { name: "Einstein", x:400, y:400, vx:0, vy:0, color:"white", superKey:"4" },
  { name: "PewDiePie", x:500, y:400, vx:0, vy:0, color:"magenta", superKey:"5" }
];

// Key state
let keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// Physics + drawing loop
function loop() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Draw background chaos (placeholder)
  ctx.fillStyle = "#333";
  ctx.fillRect(0, canvas.height-100, canvas.width, 100);

  // Update players
  players.forEach(p=>{
    // gravity
    p.vy += 0.5;
    p.x += p.vx;
    p.y += p.vy;

    // floor
    if(p.y > canvas.height-100) {
      p.y = canvas.height-100;
      p.vy = 0;
    }

    // draw
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 20, 0, Math.PI*2);
    ctx.fill();

    // trigger super moves
    if(keys[p.superKey]) {
      triggerSuperMove(p);
    }
  });

  requestAnimationFrame(loop);
}
loop();

// Super moves
function triggerSuperMove(player) {
  switch(player.name) {
    case "Ronaldo": // giant football
      ctx.fillStyle="orange";
      ctx.beginPath();
      ctx.arc(player.x+50, player.y-50, 40, 0, Math.PI*2);
      ctx.fill();
      addScore(player.name, 5);
      break;
    case "Messi": // rainbow dash
      const grad = ctx.createLinearGradient(player.x,player.y,player.x+100,player.y);
      grad.addColorStop(0,"red");
      grad.addColorStop(1,"violet");
      ctx.fillStyle=grad;
      ctx.fillRect(player.x, player.y-10, 100, 20);
      addScore(player.name, 5);
      break;
    case "Mbappé": // shockwave
      ctx.strokeStyle="cyan";
      ctx.lineWidth=4;
      ctx.beginPath();
      ctx.arc(player.x, player.y, 50, 0, Math.PI*2);
      ctx.stroke();
      addScore(player.name, 5);
      break;
    case "Einstein": // time bubble
      ctx.strokeStyle="white";
      ctx.setLineDash([5,5]);
      ctx.beginPath();
      ctx.arc(player.x, player.y, 60, 0, Math.PI*2);
      ctx.stroke();
      ctx.setLineDash([]);
      addScore(player.name, 5);
      break;
    case "PewDiePie": // brofist
      ctx.fillStyle="pink";
      ctx.fillRect(player.x-20, player.y-20, 40, 40);
      addScore(player.name, 10);
      break;
  }
}
