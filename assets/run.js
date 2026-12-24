// Art and running cycle adapted from Memdex's generator runner.
(() => {
 const canvas = document.querySelector('canvas')
 const ctx = canvas.getContext('2d')
 if (!ctx) return
 const reduced = matchMedia('(prefers-reduced-motion: reduce)')
 const width = 512, floor = 160, ink = '#231936', lime = '#d1ff44'
 let clock = 0, distance = 0, height = 0, playerX = 105, landing = 0, crashed = false
 function box(x, y, w, h, color) {
  ctx.fillStyle = color
  ctx.fillRect(Math.round(x), Math.round(y), w, h)
 }
 const sky = ctx.createLinearGradient(0, 0, 0, floor)
 sky.addColorStop(0, '#6750da')
 sky.addColorStop(.46, '#ec94cd')
 sky.addColorStop(.8, '#ffd39a')
 const towers = [39,51,46,74,60,35,38,53,70,44,31,37,62,54,30,48,36,73,55,43]
 function skyline(scroll, size, color, windows) {
  const offset = Math.floor(scroll / size)
  for (let i = 0; i <= width / size + 1; i++) {
   const n = (i + offset) % towers.length
   const x = i * size - scroll % size, y = floor - towers[n] + (windows ? 17 : -20)
   box(x,y,size,100,color)
   if (n % 3 === 0) {
    box(x+5,y-7,10,7,color)
    box(x+9,y-19,2,12,color)
    box(x+8,y-21,4,3,'#ffecb3')
   }
   if (!windows) continue
   for (let row=0; row<5; row++) {
    for (let col=0; col<4; col++) {
     if ((n+col*3+row*7)%5 < 2) box(x+5+col*8,y+7+row*9,4,5,row%2 ? '#9a82da' : '#fabb9d')
    }
   }
  }
 }
 function scene() {
  box(0,0,width,256,sky)
  ctx.fillStyle = '#fff2ae'
  ctx.beginPath()
  ctx.arc(354,78,49,0,Math.PI*2)
  ctx.fill()
  for (let i=0; i<5; i++) box(300,76+i*10,118,2+i,sky)
  for (let i=0; i<23; i++) {
   const x = (i*137+21)%512, y = (i*i*39+12)%87
   if (!reduced.matches) ctx.globalAlpha = .68 + .32*Math.cos(clock*3+i)
   box(x,y,2,2,'#fff')
   if (i%4 === 0) {
    box(x-3,y,8,2,'#fff')
    box(x,y-3,2,8,'#fff')
   }
  }
  ctx.globalAlpha = 1
  // A short pixel trail above the city, clear of the playable lane.
  const comet = clock % 5.5
  if (!reduced.matches && comet < 1) {
   const x = 324 - 232*comet, y = 8 + 79*comet
   for (let i=8; i>=0; i--) {
    ctx.globalAlpha = Math.sin(Math.PI*comet)*(1-i/9)
    box(x+i*7,y-i*2.4,8,3,i>3 ? '#ffb8ec' : '#fff1be')
   }
   ctx.globalAlpha = Math.sin(Math.PI*comet)
   box(x-5,y-1,12,4,'#fff')
   box(x-1,y-5,4,12,'#fff')
   ctx.globalAlpha = 1
  }
  const scroll = reduced.matches ? 0 : distance
  skyline(scroll*.08,26,'#a16cbc',false)
  skyline(scroll*.24,38,'#4c3b86',true)
  box(0,floor,width,40,ink)
  box(0,floor+3,width,5,'#c7a6ff')
  box(0,floor+10,width,5,'#6851a1')
  for (let x=-(scroll%52); x<width; x+=52) {
   box(x,floor+3,3,12,ink)
   box(x+8,floor+22,23,4,'#463873')
   box(x+35,floor+22,5,4,'#463873')
  }
 }
 const fur = '#ff973b', cream = '#fff6db'
 // Pixel cat facing right. Legs and tail use the distance travelled as their gait.
 function cat() {
  const stride = Math.floor(distance/14)%4
  const ready = crashed
  const lift = reduced.matches || height ? 0 : ready ? Math.round(1+Math.sin(clock*4)) : stride%2*2
  const x = playerX-21, y = floor-38-height-lift
  box(x+2,floor-3,38,3,'#23193666')
  ctx.save()
  // Compress around the paws on landing without changing the hitbox.
  if (!reduced.matches && landing>0) {
   const compression = Math.sin(Math.PI*landing/.14)*.14
   ctx.translate(playerX,floor)
   ctx.scale(1+compression,1-compression)
   ctx.translate(-playerX,-floor)
  }
  const wave = reduced.matches ? 0 : Math.round(3*Math.sin(clock*(ready ? 5 : 20)))
  const tail = height ? 6 : 3+wave
  box(x-13,y+15+tail,18,10,ink)
  box(x-17,y+7+tail,10,12,ink)
  box(x-14,y+10+tail,4,10,cream)
  box(x-10,y+18+tail,13,4,fur)
  for (const leg of [0,1]) {
   const spread = height ? 6 : [4,0,-3,0][stride]
   const paw = x+(leg ? 27+spread : 6-spread)
   box(paw,y+28,12,10,ink)
   box(paw+3,y+30,6,5,cream)
  }
  box(x,y+12,36,21,ink)
  box(x+3,y+15,30,15,fur)
  box(x+12,y+23,19,7,cream)
  box(x+8,y+15,4,6,'#cf5530')
  box(x+15,y+15,4,6,'#cf5530')
  // Scarf, ears, cheeks and whiskers.
  box(x-4,y+11+wave,21,10,ink)
  box(x-12,y+11+wave*2,12,10,ink)
  box(x-9,y+14+wave*2,11,4,lime)
  box(x-2,y+14+wave,18,4,lime)
  box(x+16,y+11,8,19,ink)
  box(x+18,y+12,4,16,lime)
  for (const ear of [18,37]) {
   box(x+ear,y-5,10,13,ink)
   box(x+ear+3,y-2,4,10,'#ffadc1')
  }
  box(x+17,y+3,32,23,ink)
  box(x+20,y+6,26,17,fur)
  box(x+26,y+16,20,7,cream)
  const blink = crashed
  for (const eye of [26,40]) box(x+eye,y+(blink ? 13 : 10),4,blink ? 2 : 6,ink)
  box(x+34,y+16,4,3,ink)
  box(x+24,y+17,5,3,'#ff887c')
  box(x+14,y+19,7,2,ink)
  box(x+46,y+19,7,2,ink)
  if (crashed) {
   box(x+40,y+15,3,7,'#77dcff')
   box(x+41,y+21,3,3,'#e1fcff')
  }
  ctx.restore()
 }
 function gate(x, blocked, t) {
  const color = blocked ? '#ff5482' : lime
  box(x-6, floor-92, 63, 92, ink)
  box(x, floor-86, 51, 86, color)
  box(x+6, floor-80, 39, 80, '#47316d')
  if (blocked) {
   for (let i=0; i<5; i++) {
    box(x+6, floor-78+16*i, 39, 12, '#be325e')
    box(x+6, floor-78+16*i, 39, 3, '#ff89af')
   }
   box(x-14, floor-60, 79, 32, ink)
   ctx.fillStyle = '#ffb9c9'
   ctx.font = 'bold 24px monospace'
   ctx.fillText('VPN?', x-3, floor-36)
  } else {
   for(let i=0;i<5;i++){
    box(x+21+4*i,floor-57+4*i,5,5,lime)
    box(x+21+4*i,floor-25-4*i,5,5,lime)
   }
   box(x+11,floor-41,25,5,lime)
   for(let i=0;i<6;i++) box(x-12-(i*13)%41, floor-((t*85+i*23)%100),4,4,cream)
  }
 }
 function sparks(t) {
  for(let i=0;i<10;i++) {
   const a = i*2.4, r = 9+115*t
   const x = 408-r*Math.abs(Math.cos(a)), y = floor-40+r*Math.sin(a)-120*t+235*t*t
   if (y<floor && t<.69) box(x,y,7,7,i%2 ? cream : '#ff7594')
  }
 }
 const start = performance.now()
 let finish, outcome
 function frame(now) {
  clock = (now-start)/1000
  if (!finish && document.body.dataset.result) {
   finish = Math.max(.52, clock)
   outcome = document.body.dataset.result
  }
  const t = finish ? Math.max(0,clock-finish) : 0
  const blocked = outcome === 'error'
  distance = reduced.matches ? 0 : 210*(clock-t)+80*Math.min(1,t/.8)
  scene()
  playerX = 105
  if (t || (outcome && reduced.matches)) {
   const phase = reduced.matches ? 1 : Math.min(1,t/.9)
   gate(520-96*Math.min(1,phase*2),blocked,t)
   playerX += (blocked ? 274 : 344)*phase
   const jump = Math.min(1, phase*1.5)
   height = Math.round(54*4*jump*(1-jump))
   landing = Math.max(0,t-.60)
   if (landing>.14) landing = 0
   if (blocked && phase===1) {
    crashed = true
    const bounce = reduced.matches ? 1 : Math.min(1,(t-.9)/.44)
    playerX -= 83*bounce
    height = Math.round(34*4*bounce*(1-bounce))
    landing = bounce===1 ? .07 : 0
    if (!reduced.matches) sparks(t-.9)
    for (let i=0;i<3;i++) {
     const a = i*2.094+clock*5
     const x = playerX+7+26*Math.cos(a), y = floor-height-56+6*Math.sin(a)
     box(x-6,y,14,4,cream)
     box(x-1,y-5,4,14,'#ffe469')
    }
   }
  }
  ctx.save()
  if (outcome==='ok' && t>.48) {
   ctx.beginPath()
   ctx.rect(0,0,448,192)
   ctx.clip()
  }
  cat()
  ctx.restore()
  if (!reduced.matches && (!outcome || t<2.1)) requestAnimationFrame(frame)
 }
 canvas.hidden = false
 frame(start)
 if (reduced.matches) document.addEventListener('connection', () => frame(performance.now()), {once:true})
})()
