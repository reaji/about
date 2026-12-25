(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let o of t)if(o.type==="childList")for(let a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(t){let o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(t){if(t.ep)return;t.ep=!0;let o=i(t);fetch(t.href,o)}})();var Ee=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let i=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=i,n.append(t),e.replaceChildren(n);let o=document.createElement("span");o.className="sr-only",o.setAttribute("role","status"),e.after(o);let a=(l,m)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),Ee.matches){l();return}let M=t.cloneNode(!0);M.classList.add("id-ghost"),M.setAttribute("aria-hidden","true");let A=t.offsetWidth;l();let T=t.offsetWidth,S=document.createElement("span");S.className="id-bar",n.append(M,S);let v=Math.max(A,T),w=(r,f)=>({clipPath:`inset(-3px ${r-f}px -3px 0)`}),L=(r,f)=>({clipPath:`inset(-3px ${r-v}px -3px ${f}px)`}),g={duration:m?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[b,z]=m?[0,v]:[v,0],[C,F]=m?[w,L]:[L,w],R=t.animate([C(T,b),C(T,z)],g);R.finished.then(()=>R.cancel(),()=>{}),M.animate([F(A,b),F(A,z)],g).finished.then(()=>M.remove(),()=>{}),S.animate({transform:[`translateX(${b}px)`,`translateX(${z}px)`]},g).finished.then(()=>S.remove(),()=>{}),S.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:g.duration,fill:"both"})},u=()=>{let l=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${l?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},h=()=>{t.textContent=i,e.classList.remove("is-copied")},x=!1,E;e.addEventListener("click",async l=>{if(!(l.metaKey||l.ctrlKey||l.shiftKey)){l.preventDefault();try{await navigator.clipboard.writeText(i)}catch{window.location.href=e.href;return}clearTimeout(E),E=setTimeout(()=>{x=!1,o.textContent="",a(h,!1)},1700),!x&&(x=!0,o.textContent="Email address saved to clipboard",a(u,!0))}})});var Le={pearl:1,foil:2,secret:3,stardust:4},Pe=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Se=`
precision highp float;
uniform vec2 size;
uniform vec2 tilt;
uniform float density;
uniform float mode;
uniform float headerWidth;

const float TAU = 6.2831853;

vec3 spectrum(float t) { return 0.5 + 0.5 * cos(TAU * (t + vec3(0.0, 0.33, 0.67))); }

// Lilac, blue, mint and pink: the card's own header colours, in a loop.
vec3 pearlColor(float t) {
  t = fract(t) * 4.0;
  vec3 lilac = vec3(0.80, 0.77, 1.0);
  vec3 blue = vec3(0.70, 0.87, 1.0);
  vec3 mint = vec3(0.72, 0.96, 0.87);
  vec3 pink = vec3(1.0, 0.80, 0.90);
  if (t < 1.0) return mix(lilac, blue, smoothstep(0.0, 1.0, t));
  if (t < 2.0) return mix(blue, mint, smoothstep(0.0, 1.0, t - 1.0));
  if (t < 3.0) return mix(mint, pink, smoothstep(0.0, 1.0, t - 2.0));
  return mix(pink, lilac, smoothstep(0.0, 1.0, t - 3.0));
}

float random(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(random(i), random(i + vec2(1, 0)), f.x), mix(random(i + vec2(0, 1)), random(i + vec2(1, 1)), f.x), f.y);
}

float line(float value, float width) {
  float distance = abs(fract(value) - 0.5);
  return 1.0 - smoothstep(width, width + 0.08, distance);
}

vec4 pearl(vec2 p, float lean) {
  float swirl = noise(p * 1.6 + 4.0) * 0.55;
  float hue = dot(p, vec2(0.32, 0.22)) + dot(tilt, vec2(0.55, -0.4)) + swirl;
  float sweep = dot(p, normalize(vec2(1.0, 0.55))) - dot(tilt, vec2(1.0, 0.6)) + swirl * 0.5 - 0.15;
  float sheen = exp(-sweep * sweep * 2.2);
  return vec4(pearlColor(hue), (0.12 + 0.7 * sheen) * (0.25 + 0.75 * lean));
}

vec4 foil(vec2 p, vec2 pixel, float lean) {
  float fade = pow(clamp(1.0 - pixel.y / 190.0, 0.0, 1.0), 1.3) * step(pixel.x, headerWidth);
  float facet = noise(vec2(p.x * 7.0 + p.y * 5.0, p.y * 2.0));
  float hue = p.x * 0.9 + p.y * 0.5 + dot(tilt, vec2(1.1, 0.8)) + facet * 0.35;
  float glint = pow(0.5 + 0.5 * cos(TAU * (p.x * 1.1 + p.y * 0.8 - tilt.x * 1.2 - tilt.y * 0.7)), 6.0);
  float brushed = random(vec2(floor(pixel.x * 1.5 + pixel.y * 0.6), 3.0));
  vec3 color = mix(vec3(0.95), spectrum(hue), 0.55) - brushed * 0.05;
  return vec4(mix(color, vec3(1.0), glint * 0.75), fade * (0.7 + 0.3 * lean));
}

vec4 secret(vec2 p, vec2 pixel, float lean) {
  float waves = line(pixel.y / 15.0 + sin(pixel.x / 62.0) * 0.9 + sin(pixel.x / 23.0 + pixel.y / 90.0) * 0.35, 0.015);
  float ringDistance = length(pixel - size * vec2(0.76, 0.5));
  float petals = sin(atan(pixel.y - size.y * 0.5, pixel.x - size.x * 0.76) * 12.0);
  float rings = line(ringDistance / 17.0 + petals * 0.45, 0.015);
  float left = smoothstep(0.08, 0.65, -tilt.x + tilt.y * 0.35);
  float right = smoothstep(0.08, 0.65, tilt.x - tilt.y * 0.35);
  float sweep = dot(p, vec2(0.85, 0.5)) - dot(tilt, vec2(0.7, 0.5));
  float lit = 0.35 + 0.65 * exp(-sweep * sweep * 2.5);
  vec3 color = mix(vec3(0.35, 0.42, 0.75), spectrum(p.x * 0.45 - p.y * 0.25 + dot(tilt, vec2(0.6, 0.5))), 0.65);
  return vec4(color, max(waves * left, rings * right) * lit * 0.36 * lean);
}

vec4 stardust(vec2 p, vec2 pixel, float lean) {
  vec4 result = vec4(0.0);
  for (int layer = 0; layer < 2; layer++) {
    float spacing = layer == 0 ? 4.0 : 11.0;
    vec2 cell = floor(pixel / spacing) + float(layer) * 91.0;
    vec2 center = 0.25 + 0.5 * vec2(random(cell), random(cell + 17.0));
    vec2 facing = 2.6 * vec2(random(cell + 31.0), random(cell + 47.0)) - 1.3;
    vec2 miss = facing - tilt * 1.5 - p * 0.35;
    float flash = exp(-dot(miss, miss) * (layer == 0 ? 9.0 : 14.0));
    float distance = length(fract(pixel / spacing) - center) * spacing;
    float radius = layer == 0 ? 0.65 : 1.05;
    float alpha = flash * (1.0 - smoothstep(radius - 0.5, radius + 0.5, distance)) * (0.3 + 0.7 * lean);
    vec3 color = mix(spectrum(random(cell + 63.0) + dot(tilt, vec2(0.5))), vec3(0.62, 0.66, 1.0), 0.5);
    if (alpha > result.a) result = vec4(color, alpha);
  }
  return result;
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x / density, size.y - gl_FragCoord.y / density);
  vec2 p = (pixel - size * 0.5) / (max(size.x, size.y) * 0.5);
  float lean = smoothstep(0.04, 0.6, length(tilt));
  vec4 color = mode < 1.5 ? pearl(p, lean)
    : mode < 2.5 ? foil(p, pixel, lean)
    : mode < 3.5 ? secret(p, pixel, lean)
    : stardust(p, pixel, lean);
  float dither = (random(gl_FragCoord.xy) - 0.5) / 255.0;
  float alpha = clamp(color.a, 0.0, 1.0);
  gl_FragColor = vec4(clamp(color.rgb + dither, 0.0, 1.0) * alpha, alpha);
}
`;function ve(e){let i=e.createProgram();for(let[t,o]of[[e.VERTEX_SHADER,Pe],[e.FRAGMENT_SHADER,Se]]){let a=e.createShader(t);e.shaderSource(a,o),e.compileShader(a),e.attachShader(i,a)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(i,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(i,t)]))}function Te(e){let i=document.createElement("canvas");i.className="card-finish",i.setAttribute("aria-hidden","true");let n=i.getContext("webgl",{antialias:!1,depth:!1}),t=n&&ve(n);if(!t)return null;let o;function a(){let h=o&&Le[o.name];!t||!h||(n.uniform1f(t.mode,h),n.uniform2f(t.tilt,o.x,o.y),n.drawArrays(n.TRIANGLES,0,3))}function u(){if(!t)return;let h=Math.min(window.devicePixelRatio,2);i.width=Math.round(e.clientWidth*h),i.height=Math.round(e.clientHeight*h),n.viewport(0,0,i.width,i.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,h),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),a()}return i.addEventListener("webglcontextlost",h=>{h.preventDefault(),t=null}),i.addEventListener("webglcontextrestored",()=>{t=ve(n),u()}),e.prepend(i),new ResizeObserver(u).observe(e),(h,x,E)=>{o={name:h,x,y:E},a()}}var G=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],ze=1600,Re=1500;function ge(e,i,n){let t=[],o=0;return a=>{a<o||(t=[...t.filter(u=>a-u<i),a],!(t.length<e)&&(t=[],o=a+Re,n()))}}function Ce(e,i){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=G.map(({name:r})=>{let f=document.createElement("span");return f.className="finish-swatch",f.dataset.swatch=r,f}),o=document.createElement("span");o.className="finish-title",n.append(...t,o);let a=document.createElement("div");a.className="finish-label",a.setAttribute("role","status"),document.body.append(n,a);let u=0,h=()=>G.findIndex(({name:r})=>r===e.dataset.finish);function x(r){let{name:f,label:P}=G[r];e.dataset.finish=f,o.textContent=P,a.textContent=P,t.forEach(($,_)=>$.toggleAttribute("data-selected",_===r))}let E=(r=1)=>(h()+r+G.length)%G.length;function l(){a.setAttribute("data-open",""),clearTimeout(u),u=setTimeout(()=>a.removeAttribute("data-open"),ze)}function m(r){x(r),l(),i.showOff()}let M=!1,A=0,T=0;function S(){clearTimeout(T),!n.hasAttribute("data-open")&&(x(h()),a.removeAttribute("data-open"),n.setAttribute("data-open",""))}function v(){M=!1,clearTimeout(T),n.removeAttribute("data-open")}let w="",L=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!i.canPlay())return;let f=r.key.toLowerCase();if(f==="z")M=!0,A=h(),T=setTimeout(S,160);else if(M&&f==="x")S(),x(E(r.shiftKey?-1:1)),i.showOff();else if(M&&f==="escape")x(A),v();else if(/^[a-z]$/.test(f)){w=(r.timeStamp-L<1500?w:"")+f,L=r.timeStamp;let P=G.findIndex(({words:$})=>$.some(_=>w.endsWith(_)));if(P<0)return;w="",m(P)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&v()}),window.addEventListener("blur",v);let g=()=>{i.canPlay()&&!M&&m(E())},b=ge(5,1e3,g),z=0,C=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let f=r.clientX-C;Math.sign(f)===z?C=r.clientX:Math.abs(f)>70&&(z=Math.sign(f),C=r.clientX,b(r.timeStamp))});function F(r){if(r.target.closest("a")||!i.canPlay())return;let f=E();i.flip(()=>{x(f),l()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&i.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",F);let R=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:f,clientX:P,clientY:$}=r,_=R&&f-R.time<320&&Math.hypot(P-R.x,$-R.y)<30;R=_?null:{time:f,x:P,y:$},_&&F(r)}),function(){let r=ge(4,1e3,g),f=0;window.addEventListener("devicemotion",({acceleration:P,timeStamp:$})=>{!P||P.x===null||Math.hypot(P.x,P.y,P.z)<15||$-f<90||(f=$,r($))})}}var ne=300,Fe=1400,$e=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,_e=`
precision highp float;
uniform vec2 origin;
uniform vec2 halfSize;
uniform vec3 center;
uniform vec3 axisX;
uniform vec3 axisY;
uniform float ground;
uniform float radius;
uniform float canvasHeight;

float shadowFrom(vec3 point, vec3 light, float lightRadius, float strength) {
  vec3 normal = cross(axisX, axisY);
  vec3 ray = light - point;
  vec3 hit = point + ray * dot(center - point, normal) / dot(ray, normal) - center;
  vec2 local = vec2(dot(hit, axisX), dot(hit, axisY));
  vec2 nearest = clamp(local, -halfSize, halfSize);
  float height = max(1.0, center.z + axisX.z * nearest.x + axisY.z * nearest.y + ground);
  float softness = max(0.8, lightRadius * height / (light.z + ground));
  float corner = min(radius + softness * 1.5, halfSize.y);
  vec2 edge = abs(local) - halfSize + corner;
  float edgeDistance = length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - corner;
  return strength / (1.0 + height / 260.0) * (1.0 - smoothstep(-2.0 * softness, 2.0 * softness, edgeDistance));
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, canvasHeight - gl_FragCoord.y) - origin;
  vec3 point = vec3(pixel * (1.0 + ground / ${Fe}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function xe(e){let i=e.createProgram();for(let[t,o]of[[e.VERTEX_SHADER,$e],[e.FRAGMENT_SHADER,_e]]){let a=e.createShader(t);e.shaderSource(a,o),e.compileShader(a),e.attachShader(i,a)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(i,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(i,t)]))}function Xe(e,i){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),o=t&&xe(t);if(!o)return null;let a,u;function h(){if(!o||!a||!u)return;let{tiltX:l,tiltY:m,x:M,y:A,z:T,height:S}=u,[v,w,L,g]=[Math.sin(l),Math.cos(l),Math.sin(m),Math.cos(m)],b=[g,L*v,-L*w],z=[0,w,v],C=Math.abs(b[2])*a.halfWidth+Math.abs(z[2])*a.halfHeight;t.uniform2f(o.origin,a.originX,a.originY),t.uniform2f(o.halfSize,a.halfWidth,a.halfHeight),t.uniform3f(o.center,M,A,T),t.uniform3fv(o.axisX,b),t.uniform3fv(o.axisY,z),t.uniform1f(o.ground,S+C),t.uniform1f(o.radius,a.radius),t.uniform1f(o.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function x(){let l=e.getBoundingClientRect(),m=document.body.getBoundingClientRect(),M=Math.floor(Math.min(ne,l.left-m.left)),A=Math.floor(Math.min(ne,l.top-m.top)),T=Math.floor(Math.min(ne,m.right-l.right)),S=Math.floor(Math.min(ne,m.bottom-l.bottom));n.width=Math.round(l.width+M+T),n.height=Math.round(l.height+A+S),n.style.cssText=`left: ${-M}px; top: ${-A}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),a={originX:M+l.width/2,originY:A+l.height/2,halfWidth:l.width/2,halfHeight:l.height/2,radius:parseFloat(getComputedStyle(i).borderTopLeftRadius)},h()}n.addEventListener("webglcontextlost",l=>{l.preventDefault(),o=null}),n.addEventListener("webglcontextrestored",()=>{o=xe(t),x()}),e.prepend(n);let E=new ResizeObserver(x);return E.observe(e),E.observe(document.body),l=>{u=l,h()}}var ae=18,Ne=1e4,qe=2,ke=800,Q=180/Math.PI,De=(e,i)=>Math.max(-i,Math.min(i,e));function He({beta:e,gamma:i}){var n;let t=e/Q,o=i/Q,a=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/Q,u=-Math.cos(t)*Math.sin(o),h=Math.sin(t),x=Math.cos(t)*Math.cos(o),E=u*Math.cos(a)-h*Math.sin(a),l=u*Math.sin(a)+h*Math.cos(a);return{side:Math.atan2(-E,Math.hypot(x,.4))*Q,front:Math.atan2(l,x)*Q,frontTrust:Math.min(1,Math.hypot(l,x)*2)}}function Ie(e,i){let n=window.DeviceOrientationEvent,t=null,o=0,a=null,u=!1,h=0,x=(v,w)=>(w-v+540)%360-180;function E(){t=a=null,u=!1,clearTimeout(h)}function l(){u=!0,i(0,0,!0)}function m(v){if(v.beta===null||v.gamma===null)return;let{side:w,front:L,frontTrust:g}=He(v);if((!a||Math.hypot(w-a.side,x(a.front,L)*g)>qe)&&(a={side:w,front:L},u&&(t=null),u=!1,clearTimeout(h),h=setTimeout(l,ke)),u)return;t??(t={side:w,front:L});let b=1-Math.exp(-Math.min(100,Math.max(0,v.timeStamp-o))/Ne);o=v.timeStamp;let z=R=>De(R*(1-b),ae),C=z(w-t.side),F=z(x(t.front,L));t={side:w-C,front:L-F},i(C/ae,F/ae*g,!1)}let M=()=>window.addEventListener("deviceorientation",m),A=!1;async function T(){if(!A){A=!0;try{let v=await n.requestPermission();document.removeEventListener("touchend",S),v==="granted"&&M()}catch{}A=!1}}function S(v){v.target.closest("a, button")||T()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",S),T()):n&&M(),window.addEventListener("orientationchange",E),E}var We=500,re=450,ye=950,se=2800,Oe=1e3,le=4400,we=36,Ye=4,be=90,Be=1500,s=document.querySelector(".card-stage"),B=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),k=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(s){let e=function(){for(let c of M){let d=0,p=0;for(let y=c;y&&y!==m&&m.contains(y);y=y.offsetParent)d+=y.offsetLeft,p+=y.offsetTop;c.style.setProperty("--center-x",`${m.clientWidth/2-d}px`),c.style.setProperty("--center-y",`${m.clientHeight/2-p}px`)}},i=function(c,d,p,y){let W=c-d,O=p+W/re,Y=Math.exp(-y/re);return[d+(W+O*y)*Y,(p-O*y/re)*Y]},n=function(c){if(D<=0)return 0;D-=c;let d=1-Math.max(0,D)/ye,p=d<.5?4*d**3:1-(2-2*d)**3/2;return p<.5?p*180:(H?.(),H=null,D<=0&&(X=se),p*180-180)},t=function(c){if(I<=0)return{y:0,z:0,bow:0,lift:1};I-=c;let d=le-Math.max(0,I),p=(N,te)=>Math.max(0,Math.min(1,(d-N)/(te-N))),y=N=>N**3*(N*(N*6-15)+10),W=(1-p(0,900))**3,O=y(p(400,1300)),Y=y(p(1150,2150)),K=y(p(1300,2250)),ee=y(p(2780,3550)**.8),U=y(p(3700,le));return{y:-oe*(1-ee)-be*(1-Y)-(ce-oe-be)*W,z:90*(1-K)-(we-2)*K*(1-U),bow:-(4+6*O)*(1-K),lift:U}},o=function(c){let d=L?Math.max(1,Math.min(c-L,64)):16;if(L=c,X>0){X-=d;let q=1-Math.max(0,X)/se,J=Math.sin(q*Math.PI)*.9;F=-Math.cos(q*Math.PI*3)*J,R=-Math.sin(q*Math.PI*3)*J,f=!1,X<=0&&u()}let p=t(d),y=I>0;s.toggleAttribute("data-arriving",y);let W=y?0:F,O=y?0:R;if(y&&(P=420),P+=((f?420:110)-P)*(1-Math.exp(-d/180)),f)[g,z]=i(g,W,z,d),[b,C]=i(b,O,C,d);else{let q=1-Math.exp(-d/P),J=(W-g)*q,pe=(O-b)*q;g+=J,b+=pe,z=J/d,C=pe/d}!s.hasAttribute("data-focused")&&!y&&(r+=d/7e3*Math.PI*2);let Y=Math.sin(r),K=-b*(B.matches?4:5)+p.bow,ee=n(d),U=Math.sin(ee*v),N=g*(B.matches?6:9)+ee,te=g*4,de=b*3-Y*4+p.y;s.style.setProperty("--tilt-x",`${K}deg`),s.style.setProperty("--tilt-y",`${N}deg`),s.style.setProperty("--follow-x",`${te}px`),s.style.setProperty("--follow-y",`${de}px`),s.style.setProperty("--push",`${p.z-Math.abs(U)*m.offsetWidth*.4}px`),s.style.setProperty("--tuck",`${p.lift*(1-Math.abs(U))}`),s.style.setProperty("--light-x",`${50+g*40}%`),s.style.setProperty("--light-y",`${50+b*40}%`);let fe=Math.hypot(g,b),he=1-Math.exp(-fe*4),ue=he/Math.max(fe,.001);s.style.setProperty("--foil",he),s.style.setProperty("--foil-x",g*ue),s.style.setProperty("--foil-y",b*ue),s.style.setProperty("--portrait-shadow-x",`${g*7}px`),s.style.setProperty("--portrait-shadow-y",`${8+b*5}px`);let Ae=(we+Y*5)*(1-.75*Math.min(1,Math.hypot(g,b)));A?.({tiltX:K*v,tiltY:N*v,x:te,y:de,z:p.z,height:Ae});let me=q=>Math.max(-1,Math.min(1,q));T?.(s.dataset.finish,me(g+U),me(b)),w=requestAnimationFrame(o)},a=function(){!w&&j()&&(w=requestAnimationFrame(o))},u=function(){clearTimeout($),X=0,f=!0,F=0,R=0},h=function(){let c=j();if(s.toggleAttribute("data-motion",c),c)e(),a();else{cancelAnimationFrame(w),s.removeAttribute("data-arriving"),Z?.(),w=L=g=b=z=C=F=R=r=X=D=I=0,H?.(),H=null;for(let d of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])s.style.removeProperty(d)}},x=function(){V||!k.matches||(V=!0,h())},E=function(){if(!k.matches||Z)return;let c=!1;Z=Ie(s,(d,p,y)=>{c||(c=!0,Me()),x(),!(!j()||B.matches||X>0||s.hasAttribute("data-focused"))&&(f=y,F=d,R=p)})},l=function(){if(!ie()||document.hidden||(document.removeEventListener("visibilitychange",l),s.dataset.arrival="done",V||(V=k.matches),_=!0,h(),!B.matches&&!k.matches))return;let c=s.getBoundingClientRect();ce=Math.max(0,c.bottom)+240,oe=c.bottom-s.querySelector(".greeting").getBoundingClientRect().top+Ye,I=Oe+le},m=s.querySelector(".business-card"),M=m.querySelectorAll(".portrait, .identity, .contact, .experience-row"),A=Xe(s,m);s.toggleAttribute("data-simple-shadow",!A);let T=Te(m);s.dataset.finish="pearl";let S=m.querySelector("h1");S.dataset.foil=S.textContent;let v=Math.PI/180,w=0,L=0,g=0,b=0,z=0,C=0,F=0,R=0,r=0,f=!1,P=110,$=0,_=!1,V=!1,Z,X=0,D=0,H=null,I=0,ce=0,oe=0,ie=()=>s.dataset.arrival==="waiting",j=()=>!ie()&&(B.matches||k.matches&&V)&&_&&!document.hidden;window.addEventListener("pointermove",c=>{if(!j()||c.pointerType==="touch")return;s.removeAttribute("data-focused");let d=s.getBoundingClientRect(),p=c.clientX>=d.left&&c.clientX<=d.right&&c.clientY>=d.top&&c.clientY<=d.bottom?1:.3;F=Math.max(-1,Math.min(1,(c.clientX-d.left)/d.width*2-1))*p,R=Math.max(-1,Math.min(1,(c.clientY-d.top)/d.height*2-1))*p,X=0,f=!1,clearTimeout($),$=setTimeout(u,We)}),document.documentElement.addEventListener("pointerleave",u),window.addEventListener("pointercancel",u),s.addEventListener("focusin",c=>{let d=c.target.matches(":focus-visible");s.toggleAttribute("data-focused",d),d&&u()}),s.addEventListener("focusout",c=>{s.contains(c.relatedTarget)||s.removeAttribute("data-focused")}),window.addEventListener("blur",u),window.addEventListener("resize",u),document.addEventListener("visibilitychange",h),B.addEventListener("change",h),k.addEventListener("change",h);let Me=Ce(s,{canPlay:()=>(B.matches||k.matches)&&!ie()&&I<=0,showOff(){x(),X=se},flip(c){x(),!(D>0||!j())&&(u(),D=ye,H=c)}});E(),k.addEventListener("change",E),new ResizeObserver(e).observe(m),document.fonts.ready.then(e),new IntersectionObserver(([c])=>{_=c.isIntersecting,h()}).observe(s),s.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,m.querySelector(".portrait").decode()]),new Promise(c=>{setTimeout(c,Be)})]).then(()=>{document.addEventListener("visibilitychange",l),l()})}})();
})();
