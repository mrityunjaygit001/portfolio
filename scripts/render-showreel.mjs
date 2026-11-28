import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

// Render an original UI study to a silent local video. No third-party footage.
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 });
  await page.setContent('<style>body{margin:0}canvas{display:block}</style><canvas width="900" height="900"></canvas>');
  const movie = await page.evaluate(async () => {
    const canvas = document.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const backgrounds = ['#e8ddff', '#d5f4f2', '#ffe0cb', '#e5f6bc'];
    const accents = ['#643bea', '#007f86', '#b84420', '#496f19'];
    const names = ['Aurora Wallet', 'Nimbus Health', 'Orbit Commerce', 'Pulse Fitness'];
    const ease = n => 1 - Math.pow(1 - Math.min(1, Math.max(0, n)), 3);
    function box(x,y,w,h,r,color) { ctx.fillStyle=color; ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill(); }
    function text(value,x,y,size=20,color='#23203b',weight=400) { ctx.fillStyle=color; ctx.font=weight+' '+size+'px Arial'; ctx.fillText(value,x,y); }
    function circle(x,y,r,color) { ctx.fillStyle=color; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); }
    function render(t) {
      const scene=Math.floor(t/3)%4, p=(t%3)/3, a=accents[scene];
      ctx.globalAlpha=1; ctx.fillStyle=backgrounds[scene];ctx.fillRect(0,0,900,900);
      ctx.strokeStyle='#ffffff75';ctx.lineWidth=1;
      for(let i=0;i<900;i+=60){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,900);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(900,i);ctx.stroke();}
      circle(460,435,330,'#ffffff55');
      text('INTERFACES IN MOTION',48,58,13,'#49435d',600);
      text('0'+(scene+1)+' / 04',756,58,13,'#49435d',600);
      ctx.save();ctx.translate(450+18*Math.sin(t*.7),435);ctx.rotate(-.075+.02*Math.sin(t));
      ctx.shadowColor='#24183d30';ctx.shadowBlur=35;ctx.shadowOffsetY=24;
      box(-172,-339,344,682,48,'#242135');ctx.shadowColor='transparent';
      box(-162,-329,324,662,39,'#fcfbff');
      text('9:41',-134,-299,12,'#23203b',600);box(-48,-317,96,23,14,'#242135');text('••• ▰',105,-299,12);
      text(['aurora.','nimbus.','orbit.','pulse.'][scene],-137,-246,30,a,700);circle(125,-257,17,backgrounds[scene]);text('M',119,-252,13,a,600);
      if(scene===0){
        text('Your money. Your possibilities.',-137,-213,12,'#625b74');
        box(-140,-189,280,153,20,a);text('TOTAL BALANCE',-117,-158,10,'#eee5ff',600);
        text('₹ 24,580.00',-117,-106,35,'#ffffff',600);text('•••• 2048',-117,-61,12,'#eee5ff');text('VISA',78,-61,13,'#ffffff',700);
        ['↗','↙','+'].forEach((c,i)=>{circle(-93+i*93,10,23,'#eee7ff');text(c,-101+i*93,17,22,a);text(['Send','Receive','Add money'][i],-108+i*88,51,10,'#4f4765');});
        text('Your activity',-137,97,18,'#23203b',600);text('This month ↗',55,97,10,'#625b74');
        const growth=ease(p*2.4);[45,70,59,92,75,109,93,126,115,141].forEach((h,i)=>box(-136+i*28,260-h*growth,17,h*growth,5,i>7?a:'#d5c4ff'));
        if(p>.45){ctx.save();ctx.globalAlpha=ease((p-.45)*8);box(-127,161,254,64,12,'#e1f8e9');text('✓  Payment received',-109,188,13,'#216841',600);text('+ ₹4,500 added to your wallet',-109,208,10,'#216841');ctx.restore();}
      } else if(scene===1){
        text('Good morning.',-137,-202,28,'#23203b',600);text('Care is closer than you think.',-137,-174,13,'#625b74');
        box(-140,-143,280,204,18,'#e0f3f0');circle(0,-64,47,'#90cec4');text('+',-23,-45,68,'#006a70',400);text('Your next consultation',-91,12,16,'#174c51',600);text('Today · 10:30 AM',-60,38,12,'#316168');
        text('How are you feeling?',-137,108,18,'#23203b',600);['Calm','Good','Tired'].forEach((label,i)=>{box(-138+i*97,129,86,62,12,i===1?'#007f86':'#e0f3f0');text(label,-118+i*97,166,13,i===1?'#ffffff':'#17505a');});
        box(-140,222,280,49,12,a);text(p>.5?'Connecting securely…':'Join consultation  ↗',-89,252,15,'#ffffff',600);
      } else if(scene===2){
        text('Everyday. Elevated.',-137,-198,28,'#23203b',600);text('Considered essentials for your day.',-137,-169,12,'#625b74');
        box(-140,-144,280,255,18,'#ffeddf');ctx.save();ctx.translate(0,-15);ctx.rotate(-.09+.06*Math.sin(t*2));
        ctx.strokeStyle='#b56d32';ctx.lineWidth=15;ctx.beginPath();ctx.roundRect(-44,-102,88,110,43);ctx.stroke();box(-81,-48,162,153,[8,8,24,24],'#dd9950');text('orbit.',-45,34,31,'#553013',600);ctx.restore();
        text('The everyday tote',-137,155,19,'#23203b',600);text('₹ 1,299',60,183,17,a,600);text('Made for wherever you go.',-137,183,12,'#625b74');
        box(-140,221,280,49,12,p>.55?'#216841':a);text(p>.55?'✓  Added to your bag':'Add to bag   +',-70,252,15,'#ffffff',600);
      } else {
        text('Make your next move.',-137,-201,25,'#23203b',600);text('A little stronger, every day.',-137,-170,13,'#625b74');
        ctx.lineWidth=20;ctx.strokeStyle='#e1eccb';ctx.beginPath();ctx.arc(0,-20,104,0,Math.PI*2);ctx.stroke();ctx.strokeStyle=a;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,-20,104,-Math.PI/2,-Math.PI/2+Math.PI*2*.72*ease(p*2.5));ctx.stroke();
        text(String(Math.round(32*ease(p*2.5))),-38,-11,65,a,600);text('active minutes',-45,22,13,'#536539');
        text('Today’s session',-137,155,18,'#23203b',600);text('20 min',91,155,12,'#625b74');box(-140,183,280,84,16,'#e7f4d0');text('Full body flow',-117,217,17,'#344d15',600);text('A fresh start. One movement at a time.',-117,244,11,'#536539');
      }
      box(-55,313,110,4,3,'#262237');ctx.restore();
      ctx.save();const badgeY=630-10*Math.sin(t*.8);box(42,badgeY,175,70,16,'#ffffff');circle(68,badgeY+35,11,a);text('✦',60,badgeY+41,20,'#ffffff');text('Built with Flutter',87,badgeY+31,12,'#23203b',600);text('Design → interaction',87,badgeY+50,10,'#625b74');ctx.restore();
      text(names[scene],48,823,30,'#23203b',600);text('UI STUDY / ILLUSTRATIVE CONTENT',48,853,11,'#625b74',600);
      for(let i=0;i<4;i++)box(695+i*38,823,28,5,3,i===scene?a:'#ffffff');
    }
    render(1.3);
    window.poster=canvas.toDataURL('image/png');
    const mimeType=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm';
    const stream=canvas.captureStream(30);
    const recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:1400000});
    const chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const stopped=new Promise(resolve=>recorder.onstop=resolve);recorder.start();
    await new Promise(resolve=>{const start=performance.now();function frame(now){const seconds=(now-start)/1000;render(Math.min(seconds,11.999));if(seconds<12)requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});
    recorder.stop();await stopped;stream.getTracks().forEach(track=>track.stop());
    const blob=new Blob(chunks,{type:mimeType});
    return await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(blob);});
  });
  await mkdir('public/media',{recursive:true});
  await writeFile('public/media/ui-showreel.webm',Buffer.from(movie,'base64'));
  const poster=await page.evaluate(()=>window.poster.split(',')[1]);
  await writeFile('public/media/ui-showreel-poster.png',Buffer.from(poster,'base64'));
  console.log('Created 12-second silent UI showreel and poster. Video bytes:',Buffer.from(movie,'base64').length);
} finally { await browser.close(); }
