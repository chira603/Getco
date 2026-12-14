(function(){
var C=CFG,Q=QS,N=Q.length,app=document.getElementById('app'),K='getco.test.v1',tick,FL='all';
var SEC=[["Electrical Engineering","⚡"],["Reasoning & Quant","🧠"],["ગુજરાતી ભાષા","📖"],["Computer","💻"],["GK & Science","🌍"]],L=["A","B","C","D"];
var S=null;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
function sv(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function isOpen(){return /[?&]preview/.test(location.search)||Date.now()>=new Date(C.open).getTime()}
function p2(n){return n<10?'0'+n:''+n}
function fm(s){s=Math.max(0,Math.floor(s));return p2(Math.floor(s/60))+':'+p2(s%60)}
function $(i){return document.getElementById(i)}
function shell(inner,extra){app.innerHTML='<header class="top"><div class="wrap"><div class="brand"><span class="logo">⚡</span>GETCO Test Hub</div><div class="grow"></div>'+(extra||'')+'<button class="ib" data-a="theme">🌓</button></div></header><main class="wrap">'+inner+'</main><footer>Made with ❤️ by <b>'+C.maker+'</b></footer>'}
function calc(){var c=0,w=0,u=0,sc=SEC.map(function(){return[0,0]});
Q.forEach(function(q,i){sc[q[0]][1]++;if(S.ans[i]<0)u++;else if(S.ans[i]===q[3]){c++;sc[q[0]][0]++}else w++});
var tm=Math.min(C.dur,((S.fin||Date.now())-S.st)/1000);return{c:c,w:w,u:u,sc:sc,tm:tm,pass:c>=C.cutoff,acc:(c+w)?Math.round(c*100/(c+w)):0}}
/* ---------- home ---------- */
function home(){clearInterval(tick);window.scrollTo(0,0);
var h='<section class="hero"><span class="eyebrow">⚡ GETCO · વિદ્યુત સહાયક (JE Electrical)</span><h1>Mock Test 2026</h1><p>PYQ આધારિત 50 મહત્વના પ્રશ્નો · Electrical, Reasoning, ગુજરાતી, Computer અને GK</p><div class="chips"><span>📝 50 પ્રશ્ન</span><span>⏱️ 50 મિનિટ</span><span>🚫 Negative Marking નથી</span><span>🎯 Cutoff 40/50</span></div></section>',box;
if(!isOpen())box='<div class="card c"><h2>🔒 ટેસ્ટ હજી બંધ છે</h2><p class="m">ટેસ્ટ <b>14 ડિસેમ્બર 2026, બપોરે 12:40 વાગ્યે</b> ખુલશે.</p><div class="cd" id="cd"></div></div>';
else if(S&&S.done){var r=calc();box='<div class="card c"><h2>તમે ટેસ્ટ આપી દીધી છે</h2><p class="m">'+S.name+' · સ્કોર '+r.c+'/'+N+'</p><button class="btn" data-a="res">📊 Result જુઓ</button><button class="btn g" data-a="retake">🔄 ફરી આપો</button></div>'}
else if(S)box='<div class="card c"><h2>તમારી ટેસ્ટ ચાલુ છે</h2><p class="m">'+S.name+' · બાકી સમય '+fm((S.end-Date.now())/1000)+'</p><button class="btn" data-a="resume">▶️ ચાલુ રાખો</button></div>';
else box='<div class="card c"><h2>તૈયાર છો?</h2><p class="m">તમારું નામ લખો અને ટેસ્ટ શરૂ કરો</p><input class="nm" id="nm" placeholder="તમારું નામ" maxlength="40"><br><button class="btn" data-a="start">🚀 ટેસ્ટ શરૂ કરો</button></div>';
h+=box+'<div class="card"><h3>📋 સૂચનાઓ</h3><ul class="in"><li>કુલ <b>50 પ્રશ્નો</b>, દરેકનો <b>1 ગુણ</b>.</li><li>સમય <b>50 મિનિટ</b>; સમય પૂરો થતાં ટેસ્ટ આપમેળે Submit થશે.</li><li><b>Negative Marking નથી</b> — બધા પ્રશ્નો try કરો.</li><li>પાસ થવા માટે <b>Cutoff 40/50</b>.</li><li>પછી તમે Result Analysis <b>Image કે PDF</b> તરીકે ડાઉનલોડ કરી શકશો.</li></ul></div>';
shell(h);
if(!isOpen()){var u=function(){var d=new Date(C.open)-Date.now();if(d<=0){home();return}var s=Math.floor(d/1000),t=[[Math.floor(s/86400),'દિવસ'],[Math.floor(s%86400/3600),'કલાક'],[Math.floor(s%3600/60),'મિનિટ'],[s%60,'સેકન્ડ']];$('cd').innerHTML=t.map(function(x){return'<div><b>'+p2(x[0])+'</b><small>'+x[1]+'</small></div>'}).join('')};u();tick=setInterval(u,1000)}}
/* ---------- test ---------- */
function lv(){var n=Date.now();S.t[S.cur]+=(n-S.qs)/1000;S.qs=n}
function test(){clearInterval(tick);S.qs=Date.now();draw();tick=setInterval(function(){var r=(S.end-Date.now())/1000,e=$('tm');if(e){e.textContent=fm(r);$('tmw').classList.toggle('low',r<300)}if(r<=0)fin()},500)}
function draw(){var i=S.cur,q=Q[i],a=S.ans[i],last=i===N-1;
var ops=q[2].map(function(t,k){return'<button class="op'+(a===k?' on':'')+'" data-a="o" data-i="'+k+'"><i>'+L[k]+'</i><span>'+t+'</span></button>'}).join('');
var pal=Q.map(function(_,k){return'<button class="pb'+(S.ans[k]>=0?' a':'')+(S.mark[k]?' m':'')+(k===i?' c':'')+'" data-a="g" data-i="'+k+'">'+(k+1)+'</button>'}).join('');
shell('<div class="tgrid"><div><div class="card"><div class="qh"><span class="tag">'+SEC[q[0]][1]+' '+SEC[q[0]][0]+'</span><span class="m">પ્રશ્ન '+(i+1)+' / '+N+'</span></div><h2 class="q">'+q[1]+'</h2><div class="ops">'+ops+'</div></div><div class="nav"><button class="btn g" data-a="g" data-i="'+(i-1)+'"'+(i?'':' disabled')+'>◀ પાછળ</button><button class="btn g" data-a="clr">🧹 Clear</button><button class="btn g" data-a="mk">🔖 Mark & Next</button><button class="btn" data-a="'+(last?'sub':'g')+'" data-i="'+(i+1)+'">'+(last?'Submit ✅':'આગળ ▶')+'</button></div></div><aside class="card pal"><h3>Question Palette</h3><div class="pg">'+pal+'</div><div class="lg"><span>🟩 જવાબ આપ્યો</span><span>🟪 Marked</span><span>🟨 અત્યારે</span></div><button class="btn red" data-a="sub">✅ Submit Test</button></aside></div>','<div class="tmr" id="tmw">⏱️ <b id="tm">'+fm((S.end-Date.now())/1000)+'</b></div>')}
function fin(){if(S.done)return;lv();S.done=1;S.fin=Math.min(Date.now(),S.end);sv();clearInterval(tick);res()}
/* ---------- result ---------- */
var MEMES=[["🤡","ભાઈ, Cutoff 40 હતો…","તમે લાવ્યા {c}! 😂","linear-gradient(135deg,#f59e0b,#ef4444)"],["😴","આખી રાત Reels જોઈ","સવારે Result જોયું 💀","linear-gradient(135deg,#6366f1,#0ea5e9)"],["🔌","Fuse ઊડી ગયો!","Marks પણ સાથે ઊડ્યા ⚡","linear-gradient(135deg,#7c3aed,#db2777)"],["🐢","તૈયારી: Slow Motion","Result: Buffering… ⏳","linear-gradient(135deg,#059669,#0d9488)"],["🙏","મહેનત: 0%, આશા: 100%","GETCO: 'Next Time ભાઈ'","linear-gradient(135deg,#ea580c,#f59e0b)"],["🤦","Transformer ને Mutual Induction","તને Mobile ની Induction 📱","linear-gradient(135deg,#2563eb,#7c3aed)"]];
function res(){clearInterval(tick);window.scrollTo(0,0);var r=calc(),h;
if(r.pass)h='<section class="res p"><div style="font-size:64px">🏆🎉</div><h1>અભિનંદન, '+S.name+'! તમે GETCO ની નોકરી મેળવી લીધી! 🎊</h1><p>Cutoff '+C.cutoff+' ક્લિયર — વિદ્યુત સહાયક બની ગયા! ⚡</p><div class="big">'+r.c+'/'+N+'</div><p style="margin-top:8px;opacity:.85;font-size:13px">(આ Mock Test છે — અસલ પરીક્ષા માટે પણ આવી જ મહેનત ચાલુ રાખો 💪)</p></section>';
else{var ms=MEMES.slice().sort(function(){return Math.random()-.5}).slice(0,3).map(function(m){return'<div class="meme" style="background:'+m[3]+'"><b>'+m[1].replace('{c}',r.c)+'</b><div class="me">'+m[0]+'</div><b>'+m[2].replace('{c}',r.c)+'</b></div>'}).join('');
h='<section class="res f"><div style="font-size:64px">😏</div><h1>ટાઈમપાસ કરવા કરતાં થોડી મહેનત કરી શકાય!</h1><p><i>"Timepass karva karta thodi mehnat kari shakay"</i></p><div class="big">'+r.c+'/'+N+'</div><p style="margin-top:8px">Cutoff '+C.cutoff+' થી <b>'+(C.cutoff-r.c)+' ગુણ</b> દૂર 😅</p></section><div class="memes">'+ms+'</div>'}
h+='<div class="stats"><div class="stat"><b style="color:var(--ok)">'+r.c+'</b>✅ સાચા</div><div class="stat"><b style="color:var(--bad)">'+r.w+'</b>❌ ખોટા</div><div class="stat"><b>'+r.u+'</b>⏭️ બાકી</div><div class="stat"><b>'+r.acc+'%</b>🎯 Accuracy</div><div class="stat"><b>'+fm(r.tm)+'</b>⏱️ સમય</div></div>';
h+='<div class="card"><h3>📊 વિભાગ પ્રમાણે વિશ્લેષણ</h3>'+SEC.map(function(s,i){var a=r.sc[i];return'<div class="sr"><span>'+s[1]+' '+s[0]+'</span><div class="bar"><i style="width:'+Math.round(a[0]*100/a[1])+'%"></i></div><b>'+a[0]+'/'+a[1]+'</b></div>'}).join('')+'</div>';
h+='<div class="card c"><h3>⬇️ Detailed Result Analysis ડાઉનલોડ કરો</h3><p class="m">Image અથવા PDF — તમારી પસંદગી</p><button class="btn" data-a="dp">📄 PDF (Full)</button><button class="btn g" data-a="ds">🖼️ Image (Summary)</button><button class="btn g" data-a="df">🖼️ Image (Full)</button></div>';
h+='<div class="card"><h3>📝 પ્રશ્ન પ્રમાણે સમીક્ષા</h3><div class="fl" id="fl">'+[['all','બધા'],['bad','❌ ખોટા'],['skip','⏭️ બાકી'],['ok','✅ સાચા']].map(function(f){return'<button data-a="f" data-i="'+f[0]+'" class="'+(FL===f[0]?'on':'')+'">'+f[1]+'</button>'}).join('')+'</div><div id="rv">'+rv()+'</div></div><div class="c"><button class="btn g" data-a="home">🏠 Home</button><button class="btn g" data-a="retake">🔄 ફરી આપો</button></div>';
shell(h);if(r.pass)conf()}
function rv(){return Q.map(function(q,i){var a=S.ans[i],cl=a<0?'skip':a===q[3]?'ok':'bad';if(FL!=='all'&&FL!==cl)return'';
return'<div class="rv '+cl+'"><div><b>Q'+(i+1)+'.</b> '+q[1]+'</div><div class="ra">તમારો: '+(a<0?'— જવાબ આપ્યો નથી':L[a]+') '+q[2][a])+'</div><div class="ra g">સાચો: '+L[q[3]]+') '+q[2][q[3]]+'</div></div>'}).join('')||'<p class="m">અહીં કોઈ પ્રશ્ન નથી.</p>'}
function conf(){var c=document.createElement('canvas');c.id='cf';document.body.appendChild(c);var x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,P=[],cols=['#f59e0b','#10b981','#6366f1','#ec4899','#0ea5e9'];
for(var i=0;i<140;i++)P.push({x:Math.random()*W,y:-Math.random()*H,s:4+Math.random()*7,v:2+Math.random()*4,d:Math.random()*6,c:cols[i%5]});
var t0=Date.now();(function f(){x.clearRect(0,0,W,H);P.forEach(function(p){p.y+=p.v;p.x+=Math.sin(p.d+=.05)*2;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.s,p.s*1.6)});if(Date.now()-t0<5000)requestAnimationFrame(f);else c.remove()})()}
/* ---------- report image / pdf ---------- */
function rep(p,r){var c=document.createElement('canvas');c.width=1000;c.height=1414;var x=c.getContext('2d'),FN="'Noto Sans Gujarati','Nirmala UI',Shruti,Inter,sans-serif";
function t(s,px,py,sz,col,wt,al){x.font=(wt||400)+' '+sz+'px '+FN;x.fillStyle=col;x.textAlign=al||'left';x.fillText(s,px,py)}
function fit(s,w,sz,wt){x.font=(wt||400)+' '+sz+'px '+FN;while(s.length>2&&x.measureText(s).width>w)s=s.slice(0,-2)+'…';return s}
function wr(s,w,sz,n){x.font='600 '+sz+'px '+FN;var ln=[],cur='';s.split(' ').forEach(function(d){var tt=cur?cur+' '+d:d;if(x.measureText(tt).width>w&&cur){ln.push(cur);cur=d}else cur=tt});ln.push(cur);if(ln.length>n){ln=ln.slice(0,n);ln[n-1]=fit(ln[n-1]+' …',w,sz,600)}return ln}
function rr(a,b,w,h,col){x.fillStyle=col;x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,16);else x.rect(a,b,w,h);x.fill()}
x.fillStyle='#f4f5fb';x.fillRect(0,0,1000,1414);
var g=x.createLinearGradient(0,0,1000,0);g.addColorStop(0,'#4f46e5');g.addColorStop(1,'#7c3aed');x.fillStyle=g;x.fillRect(0,0,1000,p?100:170);
t('⚡ GETCO વિદ્યુત સહાયક · Result Analysis',40,p?62:72,p?32:38,'#fff',700);
if(!p)t('નામ: '+S.name+'   ·   '+new Date(S.fin||Date.now()).toLocaleString('en-IN'),40,125,24,'#e0e7ff',500);
else t('Page '+(p+1)+' / 6 · '+S.name,40,92,0,'#fff',400);
if(!p){var ok=r.pass;rr(40,195,920,110,ok?'#10b981':'#e11d48');t(ok?'🏆 અભિનંદન! Cutoff ક્લિયર — GETCO ની નોકરી પાક્કી!':'😏 Cutoff થી '+(C.cutoff-r.c)+' ગુણ દૂર — થોડી વધુ મહેનત!',500,262,32,'#fff',700,'center');
t(r.c+' / '+N,500,420,120,'#4f46e5',800,'center');t('Cutoff '+C.cutoff+'  ·  Negative Marking નથી  ·  Accuracy '+r.acc+'%',500,468,26,'#68708a',500,'center');
[['✅ સાચા',r.c,'#15a34a'],['❌ ખોટા',r.w,'#dc2626'],['⏭️ બાકી',r.u,'#68708a'],['⏱️ સમય',fm(r.tm),'#4f46e5']].forEach(function(s,i){var bx=40+i*235;rr(bx,500,220,100,'#fff');t(''+s[1],bx+110,558,44,s[2],800,'center');t(s[0],bx+110,588,20,'#68708a',500,'center')});
t('📊 વિભાગ પ્રમાણે વિશ્લેષણ',40,660,28,'#12162b',700);
SEC.forEach(function(s,i){var y=700+i*62,a=r.sc[i];t(s[1]+' '+s[0],40,y+30,22,'#12162b',600);rr(330,y+10,500,24,'#e6e8f1');if(a[0])rr(330,y+10,Math.max(24,500*a[0]/a[1]),24,'#6d5df6');t(a[0]+'/'+a[1],960,y+32,24,'#4f46e5',700,'right')});
t('🧩 પ્રશ્ન-વાર સ્થિતિ (🟩 સાચો · 🟥 ખોટો · ⬜ બાકી)',40,1050,24,'#12162b',700);
Q.forEach(function(q,i){var a=S.ans[i],bx=40+(i%10)*92,by=1075+Math.floor(i/10)*66;rr(bx,by,80,54,a<0?'#cbd0e0':a===q[3]?'#15a34a':'#dc2626');t(''+(i+1),bx+40,by+36,24,'#fff',700,'center')})}
else{for(var k=0;k<10;k++){var i=(p-1)*10+k,q=Q[i],a=S.ans[i],y=120+k*122,col=a<0?'#9aa2bd':a===q[3]?'#15a34a':'#dc2626';rr(30,y,940,112,'#fff');rr(30,y,10,112,col);
t(a<0?'⏭️':a===q[3]?'✅':'❌',70,y+68,34,'#000',400,'center');
wr('Q'+(i+1)+'. '+q[1],830,21,2).forEach(function(l,j){t(l,105,y+30+j*28,21,'#12162b',600)});
t(fit('તમારો: '+(a<0?'— જવાબ આપ્યો નથી':L[a]+') '+q[2][a]),840,18,500),105,y+92,18,a<0||a===q[3]?'#68708a':'#dc2626',500);
t(fit('સાચો: '+L[q[3]]+') '+q[2][q[3]],300,18,700),640,y+92,18,'#15a34a',700)}}
t('Made with ❤️ by '+C.maker,500,1392,22,'#4f46e5',700,'center');return c}
function ready(){return document.fonts?Promise.all(["400","500","600","700","800"].map(function(w){return document.fonts.load(w+" 20px 'Noto Sans Gujarati'")})).catch(function(){}):Promise.resolve()}
function dl(b,n){var a=document.createElement('a');a.href=typeof b==='string'?b:URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},800)}
function mkpdf(cs){var enc=new TextEncoder(),parts=[],len=0,off=[];function w(b){if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length}
function o(id,s){off[id]=len;w(id+' 0 obj\n'+s+'\nendobj\n')}
var n=cs.length,kids=[];for(var i=0;i<n;i++)kids.push((3+3*i)+' 0 R');
w('%PDF-1.4\n');o(1,'<</Type/Catalog/Pages 2 0 R>>');o(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+n+'>>');
cs.forEach(function(c,i){var b=atob(c.toDataURL('image/jpeg',.92).split(',')[1]),u=new Uint8Array(b.length),P=3+3*i,ct='q 595 0 0 842 0 0 cm /I Do Q';for(var k=0;k<b.length;k++)u[k]=b.charCodeAt(k);
o(P,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I '+(P+2)+' 0 R>>>>/Contents '+(P+1)+' 0 R>>');
o(P+1,'<</Length '+ct.length+'>>\nstream\n'+ct+'\nendstream');
off[P+2]=len;w((P+2)+' 0 obj\n<</Type/XObject/Subtype/Image/Width '+c.width+'/Height '+c.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+u.length+'>>\nstream\n');w(u);w('\nendstream\nendobj\n')});
var xr=len,tot=3+3*n,s='xref\n0 '+tot+'\n0000000000 65535 f \n';for(var j=1;j<tot;j++)s+=('0000000000'+off[j]).slice(-10)+' 00000 n \n';
w(s+'trailer\n<</Size '+tot+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
function gen(kind){var r=calc(),nm=(S.name||'result').replace(/\s+/g,'_');ready().then(function(){
if(kind==='s')return dl(rep(0,r).toDataURL('image/png'),'GETCO_Result_'+nm+'.png');
var cs=[0,1,2,3,4,5].map(function(p){return rep(p,r)});
if(kind==='p')return dl(mkpdf(cs),'GETCO_Result_'+nm+'.pdf');
var big=document.createElement('canvas');big.width=1000;big.height=1414*6;var g=big.getContext('2d');cs.forEach(function(c,i){g.drawImage(c,0,i*1414)});dl(big.toDataURL('image/png'),'GETCO_Full_Analysis_'+nm+'.png')})}
/* ---------- events ---------- */
app.addEventListener('click',function(e){var t=e.target.closest('[data-a]');if(!t||t.disabled)return;var a=t.dataset.a,i=t.dataset.i;
if(a==='theme'){var d=document.documentElement,v=d.getAttribute('data-theme')==='dark'?'light':'dark';d.setAttribute('data-theme',v);try{localStorage.setItem('getco.theme',v)}catch(x){}}
else if(a==='start'){var nm=$('nm').value.trim();if(!isOpen())return home();if(nm.length<2){alert('કૃપા કરીને તમારું નામ લખો');return}var n=Date.now();S={name:nm,st:n,end:n+C.dur*1000,ans:Array(N).fill(-1),mark:Array(N).fill(0),t:Array(N).fill(0),cur:0,done:0};sv();test()}
else if(a==='resume'){if(S.end<=Date.now())fin();else test()}
else if(a==='o'){S.ans[S.cur]=S.ans[S.cur]===+i?-1:+i;sv();draw()}
else if(a==='g'){lv();S.cur=Math.max(0,Math.min(N-1,+i));sv();draw()}
else if(a==='clr'){S.ans[S.cur]=-1;sv();draw()}
else if(a==='mk'){S.mark[S.cur]=1;lv();S.cur=Math.min(N-1,S.cur+1);sv();draw()}
else if(a==='sub'){var done=S.ans.filter(function(x){return x>=0}).length;if(confirm('તમે '+done+' પ્રશ્નોના જવાબ આપ્યા છે, '+(N-done)+' બાકી છે.\nTest Submit કરવી છે?'))fin()}
else if(a==='res')res();
else if(a==='retake'){if(confirm('જૂનું Result ભૂંસાઈ જશે. ફરી ટેસ્ટ આપવી છે?')){S=null;try{localStorage.removeItem(K)}catch(x){}home()}}
else if(a==='home')home();
else if(a==='f'){FL=i;$('rv').innerHTML=rv();[].forEach.call($('fl').children,function(b){b.classList.toggle('on',b.dataset.i===FL)})}
else if(a==='dp')gen('p');else if(a==='ds')gen('s');else if(a==='df')gen('f')});
if(S&&!S.done&&S.end<=Date.now()){S.fin=S.end;fin()}else home();
})();
