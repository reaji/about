(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let o of t)if(o.type==="childList")for(let a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function i(t){let o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(t){if(t.ep)return;t.ep=!0;let o=i(t);fetch(t.href,o)}})();var Ee=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let i=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=i,n.append(t),e.replaceChildren(n);let o=document.createElement("span");o.className="sr-only",o.setAttribute("role","status"),e.after(o);let a=(s,m)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),Ee.matches){s();return}let M=t.cloneNode(!0);M.classList.add("id-ghost"),M.setAttribute("aria-hidden","true");let E=t.offsetWidth;s();let T=t.offsetWidth,S=document.createElement("span");S.className="id-bar",n.append(M,S);let p=Math.max(E,T),y=(r,f)=>({clipPath:`inset(-3px ${r-f}px -3px 0)`}),L=(r,f)=>({clipPath:`inset(-3px ${r-p}px -3px ${f}px)`}),v={duration:m?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[w,z]=m?[0,p]:[p,0],[F,C]=m?[y,L]:[L,y],R=t.animate([F(T,w),F(T,z)],v);R.finished.then(()=>R.cancel(),()=>{}),M.animate([C(E,w),C(E,z)],v).finished.then(()=>M.remove(),()=>{}),S.animate({transform:[`translateX(${w}px)`,`translateX(${z}px)`]},v).finished.then(()=>S.remove(),()=>{}),S.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:v.duration,fill:"both"})},u=()=>{let s=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${s?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},h=()=>{t.textContent=i,e.classList.remove("is-copied")},g=!1,A;e.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(i)}catch{window.location.href=e.href;return}clearTimeout(A),A=setTimeout(()=>{g=!1,o.textContent="",a(h,!1)},1700),!g&&(g=!0,o.textContent="Email address saved to clipboard",a(u,!0))}})});var Ae={pearl:1,foil:2,secret:3,stardust:4},Le=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Pe=`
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
`;function pe(e){let i=e.createProgram();for(let[t,o]of[[e.VERTEX_SHADER,Le],[e.FRAGMENT_SHADER,Pe]]){let a=e.createShader(t);e.shaderSource(a,o),e.compileShader(a),e.attachShader(i,a)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(i,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(i,t)]))}function Se(e){let i=document.createElement("canvas");i.className="card-finish",i.setAttribute("aria-hidden","true");let n=i.getContext("webgl",{antialias:!1,depth:!1}),t=n&&pe(n);if(!t)return null;let o;function a(){let h=o&&Ae[o.name];!t||!h||(n.uniform1f(t.mode,h),n.uniform2f(t.tilt,o.x,o.y),n.drawArrays(n.TRIANGLES,0,3))}function u(){if(!t)return;let h=Math.min(window.devicePixelRatio,2);i.width=Math.round(e.clientWidth*h),i.height=Math.round(e.clientHeight*h),n.viewport(0,0,i.width,i.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,h),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),a()}return i.addEventListener("webglcontextlost",h=>{h.preventDefault(),t=null}),i.addEventListener("webglcontextrestored",()=>{t=pe(n),u()}),e.prepend(i),new ResizeObserver(u).observe(e),(h,g,A)=>{o={name:h,x:g,y:A},a()}}var U=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],Te=1600,ze=1500;function ve(e,i,n){let t=[],o=0;return a=>{a<o||(t=[...t.filter(u=>a-u<i),a],!(t.length<e)&&(t=[],o=a+ze,n()))}}function Re(e,i){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=U.map(({name:r})=>{let f=document.createElement("span");return f.className="finish-swatch",f.dataset.swatch=r,f}),o=document.createElement("span");o.className="finish-title",n.append(...t,o);let a=document.createElement("div");a.className="finish-label",a.setAttribute("role","status"),document.body.append(n,a);let u=0,h=()=>U.findIndex(({name:r})=>r===e.dataset.finish);function g(r){let{name:f,label:P}=U[r];e.dataset.finish=f,o.textContent=P,a.textContent=P,t.forEach((_,$)=>_.toggleAttribute("data-selected",$===r))}let A=(r=1)=>(h()+r+U.length)%U.length;function s(){a.setAttribute("data-open",""),clearTimeout(u),u=setTimeout(()=>a.removeAttribute("data-open"),Te)}function m(r){g(r),s(),i.showOff()}let M=!1,E=0,T=0;function S(){clearTimeout(T),!n.hasAttribute("data-open")&&(g(h()),a.removeAttribute("data-open"),n.setAttribute("data-open",""))}function p(){M=!1,clearTimeout(T),n.removeAttribute("data-open")}let y="",L=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!i.canPlay())return;let f=r.key.toLowerCase();if(f==="z")M=!0,E=h(),T=setTimeout(S,160);else if(M&&f==="x")S(),g(A(r.shiftKey?-1:1)),i.showOff();else if(M&&f==="escape")g(E),p();else if(/^[a-z]$/.test(f)){y=(r.timeStamp-L<1500?y:"")+f,L=r.timeStamp;let P=U.findIndex(({words:_})=>_.some($=>y.endsWith($)));if(P<0)return;y="",m(P)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&p()}),window.addEventListener("blur",p);let v=()=>{i.canPlay()&&!M&&m(A())},w=ve(5,1e3,v),z=0,F=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let f=r.clientX-F;Math.sign(f)===z?F=r.clientX:Math.abs(f)>70&&(z=Math.sign(f),F=r.clientX,w(r.timeStamp))});function C(r){if(r.target.closest("a")||!i.canPlay())return;let f=A();i.flip(()=>{g(f),s()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&i.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",C);let R=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:f,clientX:P,clientY:_}=r,$=R&&f-R.time<320&&Math.hypot(P-R.x,_-R.y)<30;R=$?null:{time:f,x:P,y:_},$&&C(r)}),function(){let r=ve(4,1e3,v),f=0;window.addEventListener("devicemotion",({acceleration:P,timeStamp:_})=>{!P||P.x===null||Math.hypot(P.x,P.y,P.z)<15||_-f<90||(f=_,r(_))})}}var ee=300,Fe=1400,Ce=`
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
`;function ge(e){let i=e.createProgram();for(let[t,o]of[[e.VERTEX_SHADER,Ce],[e.FRAGMENT_SHADER,_e]]){let a=e.createShader(t);e.shaderSource(a,o),e.compileShader(a),e.attachShader(i,a)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(i,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(i,t)]))}function $e(e,i){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),o=t&&ge(t);if(!o)return null;let a,u;function h(){if(!o||!a||!u)return;let{tiltX:s,tiltY:m,x:M,y:E,z:T,height:S}=u,[p,y,L,v]=[Math.sin(s),Math.cos(s),Math.sin(m),Math.cos(m)],w=[v,L*p,-L*y],z=[0,y,p],F=Math.abs(w[2])*a.halfWidth+Math.abs(z[2])*a.halfHeight;t.uniform2f(o.origin,a.originX,a.originY),t.uniform2f(o.halfSize,a.halfWidth,a.halfHeight),t.uniform3f(o.center,M,E,T),t.uniform3fv(o.axisX,w),t.uniform3fv(o.axisY,z),t.uniform1f(o.ground,S+F),t.uniform1f(o.radius,a.radius),t.uniform1f(o.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function g(){let s=e.getBoundingClientRect(),m=document.body.getBoundingClientRect(),M=Math.floor(Math.min(ee,s.left-m.left)),E=Math.floor(Math.min(ee,s.top-m.top)),T=Math.floor(Math.min(ee,m.right-s.right)),S=Math.floor(Math.min(ee,m.bottom-s.bottom));n.width=Math.round(s.width+M+T),n.height=Math.round(s.height+E+S),n.style.cssText=`left: ${-M}px; top: ${-E}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),a={originX:M+s.width/2,originY:E+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,radius:parseFloat(getComputedStyle(i).borderTopLeftRadius)},h()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),o=null}),n.addEventListener("webglcontextrestored",()=>{o=ge(t),g()}),e.prepend(n);let A=new ResizeObserver(g);return A.observe(e),A.observe(document.body),s=>{u=s,h()}}var ne=18,Xe=1e4,Ne=2,Ye=800,Q=180/Math.PI,qe=(e,i)=>Math.max(-i,Math.min(i,e));function He({beta:e,gamma:i}){var n;let t=e/Q,o=i/Q,a=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/Q,u=-Math.cos(t)*Math.sin(o),h=Math.sin(t),g=Math.cos(t)*Math.cos(o),A=u*Math.cos(a)-h*Math.sin(a),s=u*Math.sin(a)+h*Math.cos(a);return{side:Math.atan2(-A,Math.hypot(g,.4))*Q,front:Math.atan2(s,g)*Q,frontTrust:Math.min(1,Math.hypot(s,g)*2)}}function De(e,i){let n=window.DeviceOrientationEvent,t=null,o=0,a=null,u=!1,h=0,g=(p,y)=>(y-p+540)%360-180;function A(){t=a=null,u=!1,clearTimeout(h)}function s(){u=!0,i(0,0,!0)}function m(p){if(p.beta===null||p.gamma===null)return;let{side:y,front:L,frontTrust:v}=He(p);if((!a||Math.hypot(y-a.side,g(a.front,L)*v)>Ne)&&(a={side:y,front:L},u&&(t=null),u=!1,clearTimeout(h),h=setTimeout(s,Ye)),u)return;t??(t={side:y,front:L});let w=1-Math.exp(-Math.min(100,Math.max(0,p.timeStamp-o))/Xe);o=p.timeStamp;let z=R=>qe(R*(1-w),ne),F=z(y-t.side),C=z(g(t.front,L));t={side:y-F,front:L-C},i(F/ne,C/ne*v,!1)}let M=()=>window.addEventListener("deviceorientation",m),E=!1;async function T(){if(!E){E=!0;try{let p=await n.requestPermission();document.removeEventListener("touchend",S),p==="granted"&&M()}catch{}E=!1}}function S(p){p.target.closest("a, button")||T()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",S),T()):n&&M(),window.addEventListener("orientationchange",A),A}var Oe=500,oe=450,xe=950,ie=2800,We=1200,ae=3e3,ye=36,we=80,Ie=1500,l=document.querySelector(".card-stage"),B=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),H=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(l){let e=function(){for(let c of M){let d=0,x=0;for(let b=c;b&&b!==m&&m.contains(b);b=b.offsetParent)d+=b.offsetLeft,x+=b.offsetTop;c.style.setProperty("--center-x",`${m.clientWidth/2-d}px`),c.style.setProperty("--center-y",`${m.clientHeight/2-x}px`)}},i=function(c,d,x,b){let I=c-d,N=x+I/oe,k=Math.exp(-b/oe);return[d+(I+N*b)*k,(x-N*b/oe)*k]},n=function(c){if(D<=0)return 0;D-=c;let d=1-Math.max(0,D)/xe,x=d<.5?4*d**3:1-(2-2*d)**3/2;return x<.5?x*180:(O?.(),O=null,D<=0&&(X=ie),x*180-180)},t=function(c){if(W<=0)return{y:0,z:0,bow:0,lift:1};W-=c;let d=ae-Math.max(0,W),x=(Y,j)=>Math.max(0,Math.min(1,(d-Y)/(j-Y))),b=Y=>Y**3*(Y*(Y*6-15)+10),I=(1-x(0,1e3))**3,N=b(x(300,1100)),k=b(x(1280,2130)**.8),G=b(x(2280,ae));return{y:-we*(1-k)-(re-we)*I,z:90*(1-N)-(ye-2)*N*(1-G),bow:-7*(1-N),lift:G}},o=function(c){let d=L?Math.max(1,Math.min(c-L,64)):16;if(L=c,X>0){X-=d;let q=1-Math.max(0,X)/ie,J=Math.sin(q*Math.PI)*.9;C=-Math.cos(q*Math.PI*3)*J,R=-Math.sin(q*Math.PI*3)*J,f=!1,X<=0&&u()}let x=t(d),b=W>0;l.toggleAttribute("data-arriving",b);let I=b?0:C,N=b?0:R;if(b&&(P=420),P+=((f?420:110)-P)*(1-Math.exp(-d/180)),f)[v,z]=i(v,I,z,d),[w,F]=i(w,N,F,d);else{let q=1-Math.exp(-d/P),J=(I-v)*q,me=(N-w)*q;v+=J,w+=me,z=J/d,F=me/d}!l.hasAttribute("data-focused")&&!b&&(r+=d/7e3*Math.PI*2);let k=Math.sin(r),G=-w*(B.matches?4:5)+x.bow,Y=n(d),j=Math.sin(Y*p),se=v*(B.matches?6:9)+Y,le=v*4,ce=w*3-k*4+x.y;l.style.setProperty("--tilt-x",`${G}deg`),l.style.setProperty("--tilt-y",`${se}deg`),l.style.setProperty("--follow-x",`${le}px`),l.style.setProperty("--follow-y",`${ce}px`),l.style.setProperty("--push",`${x.z-Math.abs(j)*m.offsetWidth*.4}px`),l.style.setProperty("--tuck",`${x.lift*(1-Math.abs(j))}`),l.style.setProperty("--light-x",`${50+v*40}%`),l.style.setProperty("--light-y",`${50+w*40}%`);let de=Math.hypot(v,w),fe=1-Math.exp(-de*4),he=fe/Math.max(de,.001);l.style.setProperty("--foil",fe),l.style.setProperty("--foil-x",v*he),l.style.setProperty("--foil-y",w*he),l.style.setProperty("--portrait-shadow-x",`${v*7}px`),l.style.setProperty("--portrait-shadow-y",`${8+w*5}px`);let Me=(ye+k*5)*(1-.75*Math.min(1,Math.hypot(v,w)));E?.({tiltX:G*p,tiltY:se*p,x:le,y:ce,z:x.z,height:Me});let ue=q=>Math.max(-1,Math.min(1,q));T?.(l.dataset.finish,ue(v+j),ue(w)),y=requestAnimationFrame(o)},a=function(){!y&&V()&&(y=requestAnimationFrame(o))},u=function(){clearTimeout(_),X=0,f=!0,C=0,R=0},h=function(){let c=V();if(l.toggleAttribute("data-motion",c),c)e(),a();else{cancelAnimationFrame(y),l.removeAttribute("data-arriving"),Z?.(),y=L=v=w=z=F=C=R=r=X=D=W=0,O?.(),O=null;for(let d of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])l.style.removeProperty(d)}},g=function(){K||!H.matches||(K=!0,h())},A=function(){if(!H.matches||Z)return;let c=!1;Z=De(l,(d,x,b)=>{c||(c=!0,be()),g(),!(!V()||B.matches||X>0||l.hasAttribute("data-focused"))&&(f=b,C=d,R=x)})},s=function(){if(!te()||document.hidden||(document.removeEventListener("visibilitychange",s),l.dataset.arrival="done",K||(K=H.matches),$=!0,h(),!B.matches&&!H.matches))return;let c=l.getBoundingClientRect();re=Math.max(0,c.bottom)+240,W=We+ae},m=l.querySelector(".business-card"),M=m.querySelectorAll(".portrait, .identity, .contact, .experience-row"),E=$e(l,m);l.toggleAttribute("data-simple-shadow",!E);let T=Se(m);l.dataset.finish="pearl";let S=m.querySelector("h1");S.dataset.foil=S.textContent;let p=Math.PI/180,y=0,L=0,v=0,w=0,z=0,F=0,C=0,R=0,r=0,f=!1,P=110,_=0,$=!1,K=!1,Z,X=0,D=0,O=null,W=0,re=0,te=()=>l.dataset.arrival==="waiting",V=()=>!te()&&(B.matches||H.matches&&K)&&$&&!document.hidden;window.addEventListener("pointermove",c=>{if(!V()||c.pointerType==="touch")return;l.removeAttribute("data-focused");let d=l.getBoundingClientRect(),x=c.clientX>=d.left&&c.clientX<=d.right&&c.clientY>=d.top&&c.clientY<=d.bottom?1:.3;C=Math.max(-1,Math.min(1,(c.clientX-d.left)/d.width*2-1))*x,R=Math.max(-1,Math.min(1,(c.clientY-d.top)/d.height*2-1))*x,X=0,f=!1,clearTimeout(_),_=setTimeout(u,Oe)}),document.documentElement.addEventListener("pointerleave",u),window.addEventListener("pointercancel",u),l.addEventListener("focusin",c=>{let d=c.target.matches(":focus-visible");l.toggleAttribute("data-focused",d),d&&u()}),l.addEventListener("focusout",c=>{l.contains(c.relatedTarget)||l.removeAttribute("data-focused")}),window.addEventListener("blur",u),window.addEventListener("resize",u),document.addEventListener("visibilitychange",h),B.addEventListener("change",h),H.addEventListener("change",h);let be=Re(l,{canPlay:()=>(B.matches||H.matches)&&!te()&&W<=0,showOff(){g(),X=ie},flip(c){g(),!(D>0||!V())&&(u(),D=xe,O=c)}});A(),H.addEventListener("change",A),new ResizeObserver(e).observe(m),document.fonts.ready.then(e),new IntersectionObserver(([c])=>{$=c.isIntersecting,h()}).observe(l),l.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,m.querySelector(".portrait").decode()]),new Promise(c=>{setTimeout(c,Ie)})]).then(()=>{document.addEventListener("visibilitychange",s),s()})}})();
})();
