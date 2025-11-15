const C=["#FF3B3B","#FF8A00","#FFD300","#00D084","#00A3FF","#8A5CFF","#FF3BE0"];

const d=document;
const dBox=d.getElementById("digitalClock"),
      aBox=d.getElementById("analogClock"),
      hr=d.getElementById("hour"),
      mn=d.getElementById("minute"),
      sc=d.getElementById("second"),
      t=d.getElementById("time"),
      dt=d.getElementById("date"),
      face=d.getElementById("clockFace");

const pad=n=>n<10?"0"+n:n;

function neon(n){
  const c=C[n.getDay()];
  d.documentElement.style.setProperty("--neon",c);
  face.style.boxShadow=`0 0 25px ${c}55 inset`;
}

function digital(n){
  let h=n.getHours(),m=n.getMinutes(),s=n.getSeconds();
  const am=h>=12?"PM":"AM";
  h=h%12||12;
  t.textContent=`${pad(h)}:${pad(m)}:${pad(s)} ${am}`;

  const D=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const M=["January","February","March","April","May","June","July","August","September","October","November","December"];
  dt.textContent=`${D[n.getDay()]}, ${n.getDate()} ${M[n.getMonth()]} ${n.getFullYear()}`;
}

function analog(n){
  const h=n.getHours()%12,m=n.getMinutes(),s=n.getSeconds();
  hr.style.transform=`translateX(-50%) rotate(${h*30+m*0.5}deg)`;
  mn.style.transform=`translateX(-50%) rotate(${m*6}deg)`;
  sc.style.transform=`translateX(-50%) rotate(${s*6}deg)`;
}

function tick(){
  const n=new Date();
  neon(n); digital(n); analog(n);
}

tick();
setInterval(tick,1000);

dBox.onclick=()=>{dBox.style.display="none";aBox.style.display="block"};
aBox.onclick=()=>{aBox.style.display="none";dBox.style.display="block"};
