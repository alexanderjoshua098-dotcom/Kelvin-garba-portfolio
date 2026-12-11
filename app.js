var $=function(i){return document.getElementById(i)||document.createElement("div")};
// Edit these details to personalise the page, social links and business card.
// P.site is the address the QR code opens. Change it if the site moves to its own domain.
var P={site:"https://alexanderjoshua098-dotcom.github.io/Kelvin-garba-portfolio/",name:"Kelvin Garba",role:"Photographer",phone:"+234 800 000 0000",wa:"2348000000000",email:"hello@kelvingarba.com",ig:"@kelvinthegrapher",
social:[["Instagram","@kelvinthegrapher","https://instagram.com/kelvinthegrapher","#ff5c8a"],["WhatsApp","+234 800 000 0000","https://wa.me/2348000000000","#0f9d58"]]};
function pat(p,a,b){var s={tri:'<path d="M0 20L10 0L20 20Z" fill="'+b+'"/>',dot:'<circle cx="10" cy="10" r="5" fill="'+b+'"/>',zig:'<path d="M0 14L5 6L10 14L15 6L20 14" stroke="'+b+'" stroke-width="3" fill="none"/>',dia:'<path d="M10 1L19 10L10 19L1 10Z" fill="'+b+'"/>',bar:'<rect width="8" height="20" fill="'+b+'"/>',arc:'<path d="M0 20A10 10 0 0 1 20 20M5 20A5 5 0 0 1 15 20" stroke="'+b+'" stroke-width="2.5" fill="none"/>'}[p];
return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 20 20"><rect width="20" height="20" fill="'+a+'"/>'+s+'</svg>')+'")'}
var T=[["Editorial", "Red shawl", "", "", "", "490/625", "images/photo1.jpg", "50% 30%"], ["Portraits", "Three friends", "", "", "", "387/516", "images/photo2.jpg", "50% 40%"], ["Street", "Walking home", "", "", "", "452/678", "images/photo3.jpg", "50% 50%"], ["Editorial", "Colour on the stairs", "", "", "", "387/516", "images/photo4.jpg", "50% 50%"], ["Portraits", "On the steps", "", "", "", "494/619", "images/photo5.jpg", "50% 50%"], ["Street", "Stairwell", "", "", "", "387/516", "images/photo6.jpg", "50% 50%"], ["Portraits", "Two friends, sepia", "", "", "", "201/251", "images/photo7.jpg", "50% 50%"]];
function paint(e,t,fit){e.style.backgroundImage=t[6]?'url("'+t[6]+'")':pat(t[4],t[2],t[3]);if(t[6]){e.style.backgroundSize=fit||"cover";e.style.backgroundPosition=t[7]||"center";e.style.backgroundRepeat="no-repeat"}}
paint($("feat"),T[0]);var pt=$("pt");pt.style.backgroundImage='url("images/kelvin.jpg")';pt.style.backgroundSize="cover";pt.style.backgroundPosition="50% 20%";
var g=$("grid"),tiles=[];
T.forEach(function(t,i){var d=document.createElement("button");d.className="tile";d.dataset.c=t[0];d.dataset.i=i;paint(d,t);d.setAttribute("aria-label","View "+t[1]);d.innerHTML="<b>"+t[1]+"</b>";d.onclick=function(){open(i)};tiles.push(d)});
function layout(){var v=tiles.filter(function(t){return!t.hidden}),r=0;g.innerHTML="";
for(var i=0;i<v.length;i+=3,r++){var grp=v.slice(i,i+3),n=grp.length,fl=r%2==1,row=document.createElement("div");row.className="row n"+n+(fl?" flip":"");
grp.forEach(function(t,k){t.classList.toggle("big",n==1||(fl?k==n-1:k==0));row.appendChild(t)});
if(r){var m=document.createElement("div");m.className="mk";m.setAttribute("aria-hidden","true");g.appendChild(m)}
g.appendChild(row)}}
layout();
var f=$("filters");
["All","Portraits","Editorial","Street"].forEach(function(c,i){var b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",i==0);b.onclick=function(){f.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x==b)});tiles.forEach(function(t){t.hidden=c!="All"&&t.dataset.c!=c});layout()};f.appendChild(b)});

// Lightbox
var lb=$("lb"),cur=0;
function vis(){return tiles.filter(function(t){return!t.hidden}).map(function(t){return+t.dataset.i})}
function open(i){cur=i;paint($("lbi"),T[i],"contain");$("lbc").textContent=T[i][0]+": "+T[i][1];lb.classList.add("on");$("cl").focus()}
function step(d){var v=vis(),k=v.indexOf(cur);if(k<0)k=0;open(v[(k+d+v.length)%v.length])}
$("feat").onclick=function(){open(0)};
$("pv").onclick=function(){step(-1)};$("nx").onclick=function(){step(1)};
$("cl").onclick=function(){lb.classList.remove("on")};$("cl2").onclick=function(){lb.classList.remove("on")};lb.onclick=function(e){if(e.target==lb)lb.classList.remove("on")};
document.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key=="Escape")lb.classList.remove("on");if(e.key=="ArrowRight")step(1);if(e.key=="ArrowLeft")step(-1)});

// Mobile menu
var mb=$("mb"),mn=$("mn");
mb.onclick=function(){var on=mn.classList.toggle("on");mb.setAttribute("aria-expanded",on)};
mn.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){mn.classList.remove("on");mb.setAttribute("aria-expanded",false)})});
// Socials
var so=$("soc"),fm=$("fm");
P.social.forEach(function(s){var a=document.createElement("a");a.href=s[2];a.target="_blank";a.rel="noopener noreferrer";a.innerHTML='<span class="dot">'+s[0][0]+'</span><strong>'+s[0]+'</strong><span class="h">'+s[1]+'</span>';so.appendChild(a)});
fm.textContent=P.ig+"  |  "+P.email;

// Booking
var sel=$("s"),dt=$("d");
dt.min=new Date().toISOString().slice(0,10);var qp=new URLSearchParams(location.search).get("service");if(qp)sel.value=qp;
document.querySelectorAll("[data-svc]").forEach(function(b){b.onclick=function(){sel.value=b.dataset.svc;location.hash="book";$("n").focus()}});
function msg(){var v=function(i){return $(i).value.trim()};
return "Hi Kelvin, I’d like to book a shoot.\nName: "+v("n")+"\nService: "+v("s")+"\nDate: "+v("d")+"\nLocation: "+(v("l")||"Not sure yet")+"\nDetails: "+(v("m")||"None")}
$("bf").onsubmit=function(e){e.preventDefault();window.open("https://wa.me/"+P.wa+"?text="+encodeURIComponent(msg()),"_blank")};
$("em").onclick=function(e){e.preventDefault();window.open("mailto:"+P.email+"?subject="+encodeURIComponent("Booking request")+"&body="+encodeURIComponent(msg()))};

// QR code
function qrg(x,y,w){try{var q=qrcode(0,"M");q.addData(P.site);q.make();var n=q.getModuleCount(),s=w/(n+6),d="";for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))d+="M"+c+" "+r+"h1v1h-1z";
return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="18" fill="#fff"/><path transform="translate('+(x+3*s)+' '+(y+3*s)+') scale('+s+')" d="'+d+'" fill="#14142b" shape-rendering="crispEdges"/>'}catch(e){return""}}
function qrSvg(px){var g=qrg(0,0,px);return g?'<svg xmlns="http://www.w3.org/2000/svg" width="'+px+'" height="'+px+'" viewBox="0 0 '+px+' '+px+'">'+g+'</svg>':""}
// Business card (3.5 x 2 in at 300 dpi)
function card(){
return '<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="600" viewBox="0 0 1050 600"><rect width="1050" height="600" fill="#fff"/><rect x="0.5" y="0.5" width="1049" height="599" fill="none" stroke="#e4e1da"/>'
+'<g transform="translate(112 112)"><circle r="56" fill="#14142b"/><circle r="40" fill="none" stroke="#3a3a55" stroke-width="3"/><circle r="25" fill="#0a0a18"/><circle r="8" fill="#3a3a55"/><circle cx="-14" cy="-16" r="4" fill="#fff"/></g>'
+'<text x="70" y="262" font-family="Georgia,serif" font-weight="700" font-size="62" letter-spacing="3" fill="#14142b">'+P.name.toUpperCase()+'</text>'
+'<text x="72" y="312" font-family="Georgia,serif" font-size="32" fill="#5b5b78">'+P.role+'</text>'
+'<path d="M72 352L84 340L96 352L108 340L120 352L132 340L144 352L156 340L168 352L180 340L192 352" fill="none" stroke="#3b2a1f" stroke-width="4"/>'
+'<g font-family="Arial,sans-serif" font-size="29" fill="#14142b"><text x="72" y="430">'+P.phone+'</text><text x="72" y="477">'+P.email+'</text><text x="72" y="524">Instagram '+P.ig+'</text></g>'
+qrg(740,170,250)+'<text x="865" y="470" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" fill="#5b5b78">Scan to visit</text></svg>'}
var S=card();$("cv").innerHTML=S;
var QS=qrSvg(600);if(QS){$("qr").innerHTML=QS;$("qu").textContent=P.site}else{$("qrsec").hidden=true}
var out=$("dlmsg");
function qdl(n,d){var p=out;out=$("qmsg");return dl(n,d).then(function(){out=p})}
$("qsvg").onclick=function(){qdl("kelvin-garba-qr-code.svg",new Blob([QS],{type:"image/svg+xml"}))};
$("qpng").onclick=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas");c.width=c.height=1200;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,1200,1200);x.drawImage(im,0,0,1200,1200);c.toBlob(function(b){qdl("kelvin-garba-qr-code.png",b)},"image/png")};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(QS)};
async function dl(name,data){try{var d=window.claude&&await claude.use("downloads");if(!d){var u=URL.createObjectURL(data),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);out.textContent="Saved.";return}
await d.save({filename:name,data:data});out.textContent="Saved."}catch(e){out.textContent=(e&&e.code=="declined")?"Download cancelled.":"The download didn’t go through. Try again."}}
$("dsvg").onclick=function(){dl("kelvin-garba-business-card.svg",new Blob([S],{type:"image/svg+xml"}))};
$("dpng").onclick=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas");c.width=2100;c.height=1200;c.getContext("2d").drawImage(im,0,0,2100,1200);c.toBlob(function(b){dl("kelvin-garba-business-card.png",b)},"image/png")};
im.onerror=function(){out.textContent="Couldn’t build the PNG. Try the SVG."};im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(S)};
