(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let i of t)if(i.type==="childList")for(let a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function o(t){let i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(t){if(t.ep)return;t.ep=!0;let i=o(t);fetch(t.href,i)}})();var Me=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let o=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=o,n.append(t),e.replaceChildren(n);let i=document.createElement("span");i.className="sr-only",i.setAttribute("role","status"),e.after(i);let a=(s,p)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),Me.matches){s();return}let b=t.cloneNode(!0);b.classList.add("id-ghost"),b.setAttribute("aria-hidden","true");let M=t.offsetWidth;s();let T=t.offsetWidth,L=document.createElement("span");L.className="id-bar",n.append(b,L);let v=Math.max(M,T),x=(r,f)=>({clipPath:`inset(-3px ${r-f}px -3px 0)`}),P=(r,f)=>({clipPath:`inset(-3px ${r-v}px -3px ${f}px)`}),g={duration:p?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[w,z]=p?[0,v]:[v,0],[R,F]=p?[x,P]:[P,x],C=t.animate([R(T,w),R(T,z)],g);C.finished.then(()=>C.cancel(),()=>{}),b.animate([F(M,w),F(M,z)],g).finished.then(()=>b.remove(),()=>{}),L.animate({transform:[`translateX(${w}px)`,`translateX(${z}px)`]},g).finished.then(()=>L.remove(),()=>{}),L.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:g.duration,fill:"both"})},u=()=>{let s=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${s?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},h=()=>{t.textContent=o,e.classList.remove("is-copied")},y=!1,A;e.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(o)}catch{window.location.href=e.href;return}clearTimeout(A),A=setTimeout(()=>{y=!1,i.textContent="",a(h,!1)},1700),!y&&(y=!0,i.textContent="Email address saved to clipboard",a(u,!0))}})});var Ee={pearl:1,foil:2,secret:3,stardust:4},Ae=`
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
`;function me(e){let o=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,Ae],[e.FRAGMENT_SHADER,Pe]]){let a=e.createShader(t);e.shaderSource(a,i),e.compileShader(a),e.attachShader(o,a)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return null;e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(o,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(o,t)]))}function Le(e){let o=document.createElement("canvas");o.className="card-finish",o.setAttribute("aria-hidden","true");let n=o.getContext("webgl",{antialias:!1,depth:!1}),t=n&&me(n);if(!t)return null;let i;function a(){let h=i&&Ee[i.name];!t||!h||(n.uniform1f(t.mode,h),n.uniform2f(t.tilt,i.x,i.y),n.drawArrays(n.TRIANGLES,0,3))}function u(){if(!t)return;let h=Math.min(window.devicePixelRatio,2);o.width=Math.round(e.clientWidth*h),o.height=Math.round(e.clientHeight*h),n.viewport(0,0,o.width,o.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,h),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),a()}return o.addEventListener("webglcontextlost",h=>{h.preventDefault(),t=null}),o.addEventListener("webglcontextrestored",()=>{t=me(n),u()}),e.prepend(o),new ResizeObserver(u).observe(e),(h,y,A)=>{i={name:h,x:y,y:A},a()}}var K=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],Se=1600,Te=1500;function pe(e,o,n){let t=[],i=0;return a=>{a<i||(t=[...t.filter(u=>a-u<o),a],!(t.length<e)&&(t=[],i=a+Te,n()))}}function ze(e,o){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=K.map(({name:r})=>{let f=document.createElement("span");return f.className="finish-swatch",f.dataset.swatch=r,f}),i=document.createElement("span");i.className="finish-title",n.append(...t,i);let a=document.createElement("div");a.className="finish-label",a.setAttribute("role","status"),document.body.append(n,a);let u=0,h=()=>K.findIndex(({name:r})=>r===e.dataset.finish);function y(r){let{name:f,label:S}=K[r];e.dataset.finish=f,i.textContent=S,a.textContent=S,t.forEach((X,$)=>X.toggleAttribute("data-selected",$===r))}let A=(r=1)=>(h()+r+K.length)%K.length;function s(){a.setAttribute("data-open",""),clearTimeout(u),u=setTimeout(()=>a.removeAttribute("data-open"),Se)}function p(r){y(r),s(),o.showOff()}let b=!1,M=0,T=0;function L(){clearTimeout(T),!n.hasAttribute("data-open")&&(y(h()),a.removeAttribute("data-open"),n.setAttribute("data-open",""))}function v(){b=!1,clearTimeout(T),n.removeAttribute("data-open")}let x="",P=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!o.canPlay())return;let f=r.key.toLowerCase();if(f==="z")b=!0,M=h(),T=setTimeout(L,160);else if(b&&f==="x")L(),y(A(r.shiftKey?-1:1)),o.showOff();else if(b&&f==="escape")y(M),v();else if(/^[a-z]$/.test(f)){x=(r.timeStamp-P<1500?x:"")+f,P=r.timeStamp;let S=K.findIndex(({words:X})=>X.some($=>x.endsWith($)));if(S<0)return;x="",p(S)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&v()}),window.addEventListener("blur",v);let g=()=>{o.canPlay()&&!b&&p(A())},w=pe(5,1e3,g),z=0,R=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let f=r.clientX-R;Math.sign(f)===z?R=r.clientX:Math.abs(f)>70&&(z=Math.sign(f),R=r.clientX,w(r.timeStamp))});function F(r){if(r.target.closest("a")||!o.canPlay())return;let f=A();o.flip(()=>{y(f),s()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&o.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",F);let C=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:f,clientX:S,clientY:X}=r,$=C&&f-C.time<320&&Math.hypot(S-C.x,X-C.y)<30;C=$?null:{time:f,x:S,y:X},$&&F(r)}),function(){let r=pe(4,1e3,g),f=0;window.addEventListener("devicemotion",({acceleration:S,timeStamp:X})=>{!S||S.x===null||Math.hypot(S.x,S.y,S.z)<15||X-f<90||(f=X,r(X))})}}var ee=300,Ce=1400,Re=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Fe=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${Ce}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function ve(e){let o=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,Re],[e.FRAGMENT_SHADER,Fe]]){let a=e.createShader(t);e.shaderSource(a,i),e.compileShader(a),e.attachShader(o,a)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return null;e.useProgram(o),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(o,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(o,t)]))}function Xe(e,o){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),i=t&&ve(t);if(!i)return null;let a,u;function h(){if(!i||!a||!u)return;let{tiltX:s,tiltY:p,x:b,y:M,z:T,height:L}=u,[v,x,P,g]=[Math.sin(s),Math.cos(s),Math.sin(p),Math.cos(p)],w=[g,P*v,-P*x],z=[0,x,v],R=Math.abs(w[2])*a.halfWidth+Math.abs(z[2])*a.halfHeight;t.uniform2f(i.origin,a.originX,a.originY),t.uniform2f(i.halfSize,a.halfWidth,a.halfHeight),t.uniform3f(i.center,b,M,T),t.uniform3fv(i.axisX,w),t.uniform3fv(i.axisY,z),t.uniform1f(i.ground,L+R),t.uniform1f(i.radius,a.radius),t.uniform1f(i.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function y(){let s=e.getBoundingClientRect(),p=document.body.getBoundingClientRect(),b=Math.floor(Math.min(ee,s.left-p.left)),M=Math.floor(Math.min(ee,s.top-p.top)),T=Math.floor(Math.min(ee,p.right-s.right)),L=Math.floor(Math.min(ee,p.bottom-s.bottom));n.width=Math.round(s.width+b+T),n.height=Math.round(s.height+M+L),n.style.cssText=`left: ${-b}px; top: ${-M}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),a={originX:b+s.width/2,originY:M+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,radius:parseFloat(getComputedStyle(o).borderTopLeftRadius)},h()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),i=null}),n.addEventListener("webglcontextrestored",()=>{i=ve(t),y()}),e.prepend(n);let A=new ResizeObserver(y);return A.observe(e),A.observe(document.body),s=>{u=s,h()}}var ne=18,$e=1e4,ke=2,Ne=800,J=180/Math.PI,_e=(e,o)=>Math.max(-o,Math.min(o,e));function qe({beta:e,gamma:o}){var n;let t=e/J,i=o/J,a=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/J,u=-Math.cos(t)*Math.sin(i),h=Math.sin(t),y=Math.cos(t)*Math.cos(i),A=u*Math.cos(a)-h*Math.sin(a),s=u*Math.sin(a)+h*Math.cos(a);return{side:Math.atan2(-A,Math.hypot(y,.4))*J,front:Math.atan2(s,y)*J,frontTrust:Math.min(1,Math.hypot(s,y)*2)}}function De(e,o){let n=window.DeviceOrientationEvent,t=null,i=0,a=null,u=!1,h=0,y=(v,x)=>(x-v+540)%360-180;function A(){t=a=null,u=!1,clearTimeout(h)}function s(){u=!0,o(0,0,!0)}function p(v){if(v.beta===null||v.gamma===null)return;let{side:x,front:P,frontTrust:g}=qe(v);if((!a||Math.hypot(x-a.side,y(a.front,P)*g)>ke)&&(a={side:x,front:P},u&&(t=null),u=!1,clearTimeout(h),h=setTimeout(s,Ne)),u)return;t??(t={side:x,front:P});let w=1-Math.exp(-Math.min(100,Math.max(0,v.timeStamp-i))/$e);i=v.timeStamp;let z=C=>_e(C*(1-w),ne),R=z(x-t.side),F=z(y(t.front,P));t={side:x-R,front:P-F},o(R/ne,F/ne*g,!1)}let b=()=>window.addEventListener("deviceorientation",p),M=!1;async function T(){if(!M){M=!0;try{let v=await n.requestPermission();document.removeEventListener("touchend",L),v==="granted"&&b()}catch{}M=!1}}function L(v){v.target.closest("a, button")||T()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",L),T()):n&&b(),window.addEventListener("orientationchange",A),A}var Ie=500,ie=450,ge=950,oe=2800,ae=3e3,ye=36,xe=80,Ye=1500,d=document.querySelector(".card-stage"),B=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),I=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(d){let e=function(){for(let l of b){let c=0,m=0;for(let E=l;E&&E!==p&&p.contains(E);E=E.offsetParent)c+=E.offsetLeft,m+=E.offsetTop;l.style.setProperty("--center-x",`${p.clientWidth/2-c}px`),l.style.setProperty("--center-y",`${p.clientHeight/2-m}px`)}},o=function(l,c,m,E){let W=l-c,_=m+W/ie,q=Math.exp(-E/ie);return[c+(W+_*E)*q,(m-_*E/ie)*q]},n=function(l){if(Y<=0)return 0;Y-=l;let c=1-Math.max(0,Y)/ge,m=c<.5?4*c**3:1-(2-2*c)**3/2;return m<.5?m*180:(H?.(),H=null,Y<=0&&(k=oe),m*180-180)},t=function(l){if(O<=0)return{y:0,z:0,bow:0,lift:1,lightX:0,lightY:0};O-=l;let c=ae-Math.max(0,O),m=(N,Z)=>Math.max(0,Math.min(1,(c-N)/(Z-N))),E=N=>N**3*(N*(N*6-15)+10),W=(1-m(0,1e3))**3,_=E(m(300,1100)),q=E(m(1280,2130)**.8),U=E(m(2280,ae));return{y:-xe*(1-q)-(re-xe)*W,z:90*(1-_)-(ye-2)*_*(1-U),bow:-7*(1-_),lift:U,lightX:.4*Math.sin(U*Math.PI),lightY:-.5*(1-q)}},i=function(l){let c=P?Math.max(1,Math.min(l-P,64)):16;if(P=l,k>0){k-=c;let D=1-Math.max(0,k)/oe,j=Math.sin(D*Math.PI)*.9;F=-Math.cos(D*Math.PI*3)*j,C=-Math.sin(D*Math.PI*3)*j,f=!1,k<=0&&u()}let m=t(c),E=F*m.lift,W=C*m.lift;if(S+=((f?420:110)-S)*(1-Math.exp(-c/180)),f)[g,z]=o(g,E,z,c),[w,R]=o(w,W,R,c);else{let D=1-Math.exp(-c/S),j=(E-g)*D,ue=(W-w)*D;g+=j,w+=ue,z=j/c,R=ue/c}!d.hasAttribute("data-focused")&&O<=0&&(r+=c/7e3*Math.PI*2);let _=Math.sin(r),q=-w*(B.matches?4:5)+m.bow,U=n(c),N=Math.sin(U*v),Z=g*(B.matches?6:9)+U,se=g*4,le=w*3-_*4+m.y;d.style.setProperty("--tilt-x",`${q}deg`),d.style.setProperty("--tilt-y",`${Z}deg`),d.style.setProperty("--follow-x",`${se}px`),d.style.setProperty("--follow-y",`${le}px`),d.style.setProperty("--push",`${m.z-Math.abs(N)*p.offsetWidth*.4}px`),d.style.setProperty("--tuck",`${m.lift*(1-Math.abs(N))}`),d.style.setProperty("--light-x",`${50+g*40}%`),d.style.setProperty("--light-y",`${50+w*40}%`);let ce=Math.hypot(g,w),de=1-Math.exp(-ce*4),fe=de/Math.max(ce,.001);d.style.setProperty("--foil",de),d.style.setProperty("--foil-x",g*fe),d.style.setProperty("--foil-y",w*fe),d.style.setProperty("--portrait-shadow-x",`${g*7}px`),d.style.setProperty("--portrait-shadow-y",`${8+w*5}px`);let be=(ye+_*5)*(1-.75*Math.min(1,Math.hypot(g,w)));M?.({tiltX:q*v,tiltY:Z*v,x:se,y:le,z:m.z,height:be});let he=D=>Math.max(-1,Math.min(1,D));T?.(d.dataset.finish,he(g+N+m.lightX),he(w+m.lightY)),x=requestAnimationFrame(i)},a=function(){!x&&V()&&(x=requestAnimationFrame(i))},u=function(){clearTimeout(X),k=0,f=!0,F=0,C=0},h=function(){let l=V();if(d.toggleAttribute("data-motion",l),l)e(),a();else{cancelAnimationFrame(x),Q?.(),x=P=g=w=z=R=F=C=r=k=Y=O=0,H?.(),H=null;for(let c of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])d.style.removeProperty(c)}},y=function(){G||!I.matches||(G=!0,h())},A=function(){if(!I.matches||Q)return;let l=!1;Q=De(d,(c,m,E)=>{l||(l=!0,we()),y(),!(!V()||B.matches||k>0||d.hasAttribute("data-focused"))&&(f=E,F=c,C=m)})},s=function(){if(!te()||document.hidden||(document.removeEventListener("visibilitychange",s),d.dataset.arrival="done",G||(G=I.matches),$=!0,h(),!B.matches&&!I.matches))return;let l=d.getBoundingClientRect();re=Math.max(0,l.bottom)+80,O=ae},p=d.querySelector(".business-card"),b=p.querySelectorAll(".portrait, .identity, .contact, .experience-row"),M=Xe(d,p);d.toggleAttribute("data-simple-shadow",!M);let T=Le(p);d.dataset.finish="pearl";let L=p.querySelector("h1");L.dataset.foil=L.textContent;let v=Math.PI/180,x=0,P=0,g=0,w=0,z=0,R=0,F=0,C=0,r=0,f=!1,S=110,X=0,$=!1,G=!1,Q,k=0,Y=0,H=null,O=0,re=0,te=()=>d.dataset.arrival==="waiting",V=()=>!te()&&(B.matches||I.matches&&G)&&$&&!document.hidden;window.addEventListener("pointermove",l=>{if(!V()||l.pointerType==="touch")return;d.removeAttribute("data-focused");let c=d.getBoundingClientRect(),m=l.clientX>=c.left&&l.clientX<=c.right&&l.clientY>=c.top&&l.clientY<=c.bottom?1:.3;F=Math.max(-1,Math.min(1,(l.clientX-c.left)/c.width*2-1))*m,C=Math.max(-1,Math.min(1,(l.clientY-c.top)/c.height*2-1))*m,k=0,f=!1,clearTimeout(X),X=setTimeout(u,Ie)}),document.documentElement.addEventListener("pointerleave",u),window.addEventListener("pointercancel",u),d.addEventListener("focusin",l=>{let c=l.target.matches(":focus-visible");d.toggleAttribute("data-focused",c),c&&u()}),d.addEventListener("focusout",l=>{d.contains(l.relatedTarget)||d.removeAttribute("data-focused")}),window.addEventListener("blur",u),window.addEventListener("resize",u),document.addEventListener("visibilitychange",h),B.addEventListener("change",h),I.addEventListener("change",h);let we=ze(d,{canPlay:()=>(B.matches||I.matches)&&!te()&&O<=0,showOff(){y(),k=oe},flip(l){y(),!(Y>0||!V())&&(u(),Y=ge,H=l)}});A(),I.addEventListener("change",A),new ResizeObserver(e).observe(p),document.fonts.ready.then(e),new IntersectionObserver(([l])=>{$=l.isIntersecting,h()}).observe(d),d.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,p.querySelector(".portrait").decode()]),new Promise(l=>{setTimeout(l,Ye)})]).then(()=>{document.addEventListener("visibilitychange",s),s()})}})();
})();
