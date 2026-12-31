// Рисунки к меню. Напитки — вид сбоку, еда — вид сверху. Поле рисунка: x от -50 до 50, y от -58 до 58.
(function(){
  var seed=1, uid=0;
  function R(a,b){seed=(seed*16807)%2147483647; return a+(b-a)*seed/2147483647}
  function n(v){return Math.round(v*10)/10}
  function c(x,y,r,f,z){return '<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+n(r)+'" fill="'+f+'" '+(z||'')+'/>'}
  function ring(x,y,r,s,w){return c(x,y,r,'none','stroke="'+s+'" stroke-width="'+w+'"')}
  function box(x,y,w,h,a,f,r,z){return '<rect x="'+n(-w/2)+'" y="'+n(-h/2)+'" width="'+n(w)+'" height="'+n(h)+'" rx="'+(r||1.5)+'" fill="'+f+'" transform="translate('+n(x)+' '+n(y)+') rotate('+n(a)+')" '+(z||'')+'/>'}
  function p(d,f,z){return '<path d="'+d+'" fill="'+f+'" '+(z||'')+'/>'}
  function line(d,s,w){return p(d,'none','stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"')}
  function many(k,rad,fn){var o='';for(var i=0;i<k;i++){var a=i*2.39996+R(-.2,.2),d=rad*Math.sqrt((i+.5)/k);o+=fn(Math.cos(a)*d,Math.sin(a)*d,i)}return o}

  // Бокалы
  var G='#fff3ee';
  var SHAPE={
    rocks:['M-29-14L-25 46Q-25 50-21 50H21Q25 50 25 46L29-14Z',''],
    high:['M-21-44L-18 46Q-18 50-14 50H14Q18 50 18 46L21-44Z',''],
    martini:['M-38-40L0 6L38-40Z','M0 6V49M-19 50H19'],
    coupe:['M-36-36C-34-8-14-2 0-2C14-2 34-8 36-36Z','M0-2V49M-19 50H19'],
    wine:['M-25-46C-34-12-20 8 0 8C20 8 34-12 25-46Z','M0 8V49M-19 50H19'],
    mug:['M-27-26C-27 20-20 40-12 42H12C20 40 27 20 27-26Z','M27-14C46-18 46 14 22 16M-28 50H28']
  };
  function glass(shape,top,col,low,inside){
    var id='g'+(++uid),s=SHAPE[shape];
    return '<clipPath id="'+id+'"><path d="'+s[0]+'"/></clipPath>'+(s[1]?line(s[1],G,2.6):'')+
      p(s[0],'#fff','fill-opacity=".16"')+
      '<g clip-path="url(#'+id+')"><rect x="-50" y="'+top+'" width="100" height="110" fill="'+col+'"/>'+(low||'')+(inside||'')+'</g>'+line(s[0],G,2.6);
  }
  function low(y,f){return '<rect x="-50" y="'+y+'" width="100" height="90" fill="'+f+'"/>'}
  function ice(a){return a.map(function(i){return box(i[0],i[1],i[3]||16,i[3]||16,i[2],'#fff',3,'fill-opacity=".38"')}).join('')}
  function citrus(x,y,r,peel,flesh){var o=c(x,y,r,peel)+c(x,y,r*.86,'#fff4d6')+c(x,y,r*.76,flesh);for(var i=0;i<4;i++){var a=i*.785+.2;o+=line('M'+n(x-Math.cos(a)*r*.74)+' '+n(y-Math.sin(a)*r*.74)+'L'+n(x+Math.cos(a)*r*.74)+' '+n(y+Math.sin(a)*r*.74),'#fff4d6',1.3)}return o}
  function leaf(x,y,s,a,f){return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')"><path d="M0 0C-9-7-8-18 0-25C8-18 9-7 0 0Z" fill="'+(f||'#4fb765')+'"/><path d="M0-2V-19" stroke="#2c7c45" stroke-width="1.4"/></g>'}
  function straw(x,y,x2,y2,f){return line('M'+x+' '+y+'L'+x2+' '+y2,f,3.6)}
  function bubbles(k,y0,y1,w){var o='';for(var i=0;i<k;i++)o+=c(R(-w,w),R(y0,y1),R(.9,2),'#fff','fill-opacity=".6"');return o}

  // Еда
  var MEAT=['#8a4527','#763820'];
  function plate(f){return c(1.5,3,49,'#160513')+c(0,0,49,'#f6d8cd')+c(0,0,37,'#e9c0b4')+c(0,0,35.5,'#fdeee7')+f}
  function herbs(k,r){return many(k,r,function(x,y){return box(x+R(-3,3),y+R(-3,3),R(3,5.5),2,R(0,180),'#3f9a52',1)})}
  function tomato(x,y,r){var o=c(x,y,r,'#c9251c')+c(x,y,r-1.4,'#f0513b');for(var i=0;i<5;i++){var a=i*1.2566;o+=c(x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.22,'#fbb796')}return o}
  function shrimp(x,y,a,s){return '<g transform="translate('+n(x)+' '+n(y)+') rotate('+n(a)+') scale('+s+')">'+line('M-9 6A10 10 0 1 1 8 8','#c9502e',8.4)+line('M-9 6A10 10 0 1 1 8 8','#ff9270',6.4)+line('M-8.6-2L-5-.6M-3.6-8L-2-4.6M4.6-8L3-4.6M9.6-1.6L6-.6','#ffd0bd',1.6)+p('M8 8L16 9L11 16Z','#e8694a')+'</g>'}
  function fry(x,y,a,l){return box(x+.7,y+1.2,l,4.6,a,'#b9720f',1)+box(x,y,l,4.6,a,'#ffc845',1)+box(x,y-.8,l*.8,1.2,a,'#ffe59a',.6)}

  var D={
    spritz:function(){return glass('wine',-30,'#ff7a1f',low(-8,'#f0521a'),ice([[-9,-20,18],[10,-14,-24],[-2,-2,40]])+bubbles(12,-26,2,18))+citrus(21,-42,13,'#ff8c1a','#ffb03b')},
    negroni:function(){return glass('rocks',4,'#c81e24',low(28,'#9c1220'),ice([[-3,18,12,28]]))+p('M8-24C20-34 32-26 30-12C24-18 16-20 10-14Z','#ff9a26')+line('M11-19C19-27 27-22 29-15','#ffd08a',1.6)},
    margarita:function(){return glass('coupe',-28,'#d9ec86',low(-14,'#bfdc5f'))+line('M-36-36H36','#fff',5.5)+citrus(27,-40,12,'#5fb53c','#a9dd6a')},
    mojito:function(){return glass('high',-32,'#dff3cf',low(12,'#b8e39b'),ice([[-7,-20,15],[7,-4,-20],[-6,12,30],[7,28,8]])+leaf(-10,40,.7,-40)+leaf(10,16,.65,50)+leaf(-4,4,.6,-70)+citrus(6,38,9,'#5fb53c','#a9dd6a')+bubbles(10,-26,44,14))+straw(4,-34,14,-58,'#ff7450')+leaf(-6,-38,.85,-35)+leaf(-4,-38,.95,5)+leaf(-6,-38,.75,-75)},
    sour:function(){return glass('rocks',2,'#f0a02c',low(24,'#d97b1a'),'<rect x="-50" y="-4" width="100" height="13" fill="#fff1d8"/>'+ice([[4,30,14,20]]))+c(-6,-7,5.5,'#a3122a')+c(-7.6,-8.8,1.5,'#ff9aa8')+line('M-6-12Q-2-24 8-26','#7a3b22',1.6)+citrus(24,-16,11,'#f5c51f','#ffe46b')},
    espresso:function(){return glass('martini',-32,'#3b1a10','','<rect x="-50" y="-34" width="100" height="9" fill="#d9a06b"/>')+[[-8,-33,-20],[0,-31,10],[8,-33,35]].map(function(b){return '<g transform="translate('+b[0]+' '+b[1]+') rotate('+b[2]+')"><ellipse rx="4" ry="2.7" fill="#1f0b06"/><path d="M-3 0Q0 1 3 0" stroke="#7d4a30" stroke-width=".8" fill="none"/></g>'}).join('')},
    mango:function(){return glass('high',-34,'#ffb91f',low(8,'#ff8a1c'),ice([[-6,-22,15],[7,-6,-20],[-5,12,30]])+many(14,16,function(x,y){return c(x,y*1.8+18,1.7,'#3a1a12')}))+straw(3,-36,12,-58,'#fff3ee')+citrus(-20,-40,11,'#ff8c1a','#ffc04a')},
    berry:function(){return glass('high',-34,'#ff6b7d',low(10,'#e02c50'),ice([[-6,-20,15],[7,-4,-20],[-5,14,30],[6,32,5]])+bubbles(10,-28,40,14))+leaf(-8,-38,.95,-30)+leaf(-6,-38,.8,20)+p('M6-52C14-60 30-56 28-46C26-36 18-30 14-30C8-34 2-44 6-52Z','#ef2f47')+[[12,-48],[20,-50],[15,-41],[22,-43]].map(function(s){return c(s[0],s[1],1.1,'#ffd98a')}).join('')+leaf(17,-52,.5,60)},
    tea:function(){return glass('mug',-14,'#ff9a24',low(12,'#ec7412'),citrus(-6,2,11,'#ff8c1a','#ffc04a')+[[10,-8],[16,2],[8,10],[-14,-9],[2,-10],[-12,20],[4,24]].map(function(b){return c(b[0],b[1],3.6,'#ffd23f')+c(b[0]-1,b[1]-1,1,'#fff6cf')}).join(''))+line('M-8-34C-14-42-2-46-8-56M8-34C2-42 14-46 8-56','#d9b3bd',2.4)},
    cappuccino:function(){return line('M27-10C48-14 46 20 20 20','#fdeee7',6)+p('M-31-18C-30 22-18 38-8 40H8C18 38 30 22 31-18Z','#fdeee7')+p('M12 38C22 34 30 16 31-18H22C22 14 18 32 12 38Z','#e9c0b4')+p('M-31-18C-30-34-14-32-10-32C-2-42 12-38 14-32C26-34 31-26 31-18Z','#fff8f2')+line('M-18-25Q0-31 18-24','#b9744a',4)+p('M-40 44H40Q34 52 22 52H-22Q-34 52-40 44Z','#f6d8cd')},
    cheese:function(){function w(x,y,a,f,g){return '<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M-15 10L0-15L15 10Z" fill="'+g+'" transform="translate(1 2.5)"/><path d="M-15 10L0-15L15 10Z" fill="'+f+'"/>'+c(-3,4,2.4,g)+c(5,5,1.7,g)+c(0,-4,1.8,g)+'</g>'}return c(1.5,3,49,'#160513')+c(0,0,49,'#a8623a')+c(0,0,46,'#bf7648')+line('M-40-18Q0-26 40-18M-45 4Q0-4 45 4M-38 26Q0 18 38 26','#a8623a',1.6)+w(-19,-15,-15,'#ffd257','#d99a1f')+w(-1,-23,25,'#ffd257','#d99a1f')+w(-21,14,10,'#fff3dc','#d8bd98')+w(-2,24,-20,'#fff3dc','#d8bd98')+many(11,13,function(x,y){return c(x+23,y+2,5.4,'#4d1a5e')+c(x+21.4,y+.4,1.5,'#b98acb')})+many(5,9,function(x,y){return c(x+20,y-25,3.6,'#7a4322')+c(x+19,y-26,1.2,'#c99163')})+leaf(30,-8,.5,40)},
    shrimp:function(){return plate([[-14,-14,0],[10,-18,50],[-19,10,-70],[2,6,20],[16,20,120]].map(function(s){return shrimp(s[0],s[1],s[2],.95)}).join('')+c(22,-1,9,'#e9c0b4')+c(22,-1,7.4,'#e8432a')+c(20.4,-2.6,2,'#ff9a80')+herbs(8,30))},
    bruschetta:function(){return plate([[-17,-6,-18],[3,4,-18],[21,10,-18]].map(function(b){return '<g transform="translate('+b[0]+' '+b[1]+') rotate('+b[2]+')"><rect x="-8" y="-22" width="17" height="45" rx="8" fill="#8f4d10"/><rect x="-9" y="-24" width="17" height="45" rx="8" fill="#e0a04a"/><rect x="-6.6" y="-21" width="12.4" height="39" rx="6" fill="#fff6ea"/>'+tomato(-1,-13,5.6)+tomato(0,-2,5.6)+tomato(-1,9,5.6)+'</g>'+leaf(b[0]+2,b[1]+6,.55,30)}).join(''))},
    fries:function(){return plate(many(30,25,function(x,y){return fry(x,y,R(0,180),R(18,25))})+many(22,25,function(x,y){return box(x,y,4.5,1.8,R(0,180),'#fff8e4',.6)})+herbs(10,24))},
    steak:function(){var s='M-27 2C-30-16-14-27 4-25C22-23 31-10 26 4C22 17 8 14-2 20C-14 27-25 16-27 2Z';return plate(p(s,'#3d160d','transform="translate(1 3)"')+p(s,'#f0c9a8')+p(s,'#7b3420','transform="translate(.5 .5) scale(.9)"')+line('M-19-10L-2 14M-9-18L10 10M3-20L20 3','#3d160d',3.4)+line('M-10 4C-2-2 6 0 12-8','#d99a78',1.8)+leaf(-14,-3,.62,60)+leaf(-14,-3,.62,100)+c(24,22,8.4,'#e9c0b4')+c(24,22,6.8,'#5a2414')+tomato(-22,25,6)+tomato(-10,29,5))},
    burger:function(){return c(1.5,42,1,'none')+p('M-44 46H44Q40 54 28 54H-28Q-40 54-44 46Z','#f6d8cd')+box(0,38,68,15,0,'#d98a2a',7)+box(0,27,74,11,0,'#5a2414',5.5)+p('M-37 20H37L26 31L15 21L2 32L-12 21Z','#ffc12e')+box(-15,16,30,6,0,'#f0513b',3)+box(17,16,30,6,0,'#f0513b',3)+line('M-37 11Q-31 6-25 11T-13 11T-1 11T11 11T23 11T36 10','#5cc26f',6)+p('M-35 6C-36-20-18-32 0-32C18-32 36-20 35 6Z','#d98a2a')+p('M-30-2C-28-18-14-26-2-27C-14-20-22-12-24-2Z','#f0b255')+[[-12,-18],[2,-23],[14,-16],[0,-12],[22,-7],[-20,-7]].map(function(s){return box(s[0],s[1],5,2.8,s[0]*2,'#fff1cf',1.4)}).join('')},
    pasta:function(){var o='';for(var i=0;i<30;i++){var r=R(7,20);o+='<g transform="translate('+n(R(-9,9))+' '+n(R(-9,9))+') rotate('+n(R(0,360))+')">'+line('M'+n(-r)+' 0A'+n(r)+' '+n(r)+' 0 0 1 '+n(r)+' 0',i%3?'#ffe3a0':'#eebf66',3)+'</g>'}return plate(c(0,0,31,'#fff3d9')+o+shrimp(-12,-10,10,.85)+shrimp(13,-4,80,.85)+shrimp(-4,15,-60,.85)+tomato(17,15,5)+tomato(-22,8,5)+tomato(4,-21,5)+herbs(14,26))},
    cheesecake:function(){return p('M-44 40H44Q40 49 28 49H-28Q-40 49-44 40Z','#f6d8cd')+p('M-34 10L30-8V20L-34 40Z','#fff0cd')+p('M-34 31L30 13V22L-34 40Z','#b9723a')+p('M30-8L36 4V32L30 22Z','#eed6a4')+p('M-34 10L30-8L36 4L-34 40L-34 10Z','none')+p('M-34 10C-20-8 8-20 30-8L-34 10Z','#fffaf0')+p('M-22 6C-8-10 14-18 27-8C26 0 22-1 20 5C17 12 13 0 9 5C6 14 1 4-3 8C-6 17-10 9-13 9Z','#c91c47')+c(4,-13,6,'#3b1238')+c(13,-15,6,'#ef2f47')+c(2,-15,1.6,'#a98ab5')+c(11,-17,1.6,'#ffc0c8')+leaf(18,-15,.55,40)},
    fondant:function(){return p('M-46 40H46Q42 49 30 49H-30Q-42 49-46 40Z','#f6d8cd')+p('M-34 38C-36 26-32 2-28-2H8C12 2 16 26 14 38Z','#4a2014')+p('M-28-2C-26-8 6-8 8-2C6 3-26 3-28-2Z','#6d3522')+p('M-16-3C-12-6 0-6 3-2C5 12 4 24 9 33C14 41-4 41-3 33C-2 22-6 18-8 8C-10 2-17 2-16-3Z','#a4562c')+line('M-9-2C-4 6-2 16 2 28','#d98a58',2)+c(29,22,16,'#fff3dc')+c(24,16,5,'#fffdf6')+line('M17 33Q29 41 42 32','#ecd3a8',3)+leaf(30,8,.62,20)+many(8,16,function(x,y){return c(x-10,y*.2-3,1,'#fff')})}
  };
  window.ART=function(k){seed=7;for(var i=0;i<k.length;i++)seed=seed*31%99991+k.charCodeAt(i);return D[k]?D[k]():''};

  // Барная стойка для шапки: бокалы на фоне лампы и их отражение
  window.BAR=function(){
    var L=[['mojito',56,1.62],['espresso',134,1.5],['spritz',214,2.02],['negroni',292,1.5],['berry',352,1.5]],Y=292;
    function row(){return L.map(function(g){return '<g transform="translate('+g[1]+' '+n(Y-50*g[2])+') scale('+g[2]+')">'+ART(g[0])+'</g>'}).join('')}
    return '<svg viewBox="0 0 400 350" aria-hidden="true"><circle cx="206" cy="172" r="160" fill="#ff7450"/><circle cx="206" cy="172" r="118" fill="#ff8f66"/><rect x="-900" y="'+Y+'" width="2200" height="70" fill="#1c0719"/><g opacity=".2" transform="translate(0 '+(2*Y+4)+') scale(1 -1)">'+row()+'</g><rect x="-900" y="'+Y+'" width="2200" height="3" fill="#ffb59c"/>'+row()+'</svg>'};
})();
