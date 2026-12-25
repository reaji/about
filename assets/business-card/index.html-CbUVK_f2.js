(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(let e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(let i of e)if(i.type==="childList")for(let a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function o(e){let i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(e){if(e.ep)return;e.ep=!0;let i=o(e);fetch(e.href,i)}})();var Mt=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(t=>{let o=t.textContent,n=document.createElement("span");n.className="id-mail";let e=document.createElement("span");e.className="id-words",e.textContent=o,n.append(e),t.replaceChildren(n);let i=document.createElement("span");i.className="sr-only",i.setAttribute("role","status"),t.after(i);let a=(l,p)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),e.getAnimations().forEach(r=>r.cancel()),Mt.matches){l();return}let b=e.cloneNode(!0);b.classList.add("id-ghost"),b.setAttribute("aria-hidden","true");let M=e.offsetWidth;l();let z=e.offsetWidth,P=document.createElement("span");P.className="id-bar",n.append(b,P);let v=Math.max(M,z),x=(r,f)=>({clipPath:`inset(-3px ${r-f}px -3px 0)`}),L=(r,f)=>({clipPath:`inset(-3px ${r-v}px -3px ${f}px)`}),g={duration:p?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[w,T]=p?[0,v]:[v,0],[R,F]=p?[x,L]:[L,x],C=e.animate([R(z,w),R(z,T)],g);C.finished.then(()=>C.cancel(),()=>{}),b.animate([F(M,w),F(M,T)],g).finished.then(()=>b.remove(),()=>{}),P.animate({transform:[`translateX(${w}px)`,`translateX(${T}px)`]},g).finished.then(()=>P.remove(),()=>{}),P.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:g.duration,fill:"both"})},u=()=>{let l=window.innerWidth<421&&t.closest(".id, .business-card");e.innerHTML=`${l?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,t.classList.add("is-copied")},h=()=>{e.textContent=o,t.classList.remove("is-copied")},y=!1,E;t.addEventListener("click",async l=>{if(!(l.metaKey||l.ctrlKey||l.shiftKey)){l.preventDefault();try{await navigator.clipboard.writeText(o)}catch{window.location.href=t.href;return}clearTimeout(E),E=setTimeout(()=>{y=!1,i.textContent="",a(h,!1)},1700),!y&&(y=!0,i.textContent="Email address saved to clipboard",a(u,!0))}})});var At={pearl:1,foil:2,secret:3,stardust:4},Et=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Lt=`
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
`;function pt(t){let o=t.createProgram();for(let[e,i]of[[t.VERTEX_SHADER,Et],[t.FRAGMENT_SHADER,Lt]]){let a=t.createShader(e);t.shaderSource(a,i),t.compileShader(a),t.attachShader(o,a)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(o,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(e=>[e,t.getUniformLocation(o,e)]))}function Pt(t){let o=document.createElement("canvas");o.className="card-finish",o.setAttribute("aria-hidden","true");let n=o.getContext("webgl",{antialias:!1,depth:!1}),e=n&&pt(n);if(!e)return null;let i;function a(){let h=i&&At[i.name];!e||!h||(n.uniform1f(e.mode,h),n.uniform2f(e.tilt,i.x,i.y),n.drawArrays(n.TRIANGLES,0,3))}function u(){if(!e)return;let h=Math.min(window.devicePixelRatio,2);o.width=Math.round(t.clientWidth*h),o.height=Math.round(t.clientHeight*h),n.viewport(0,0,o.width,o.height),n.uniform2f(e.size,t.clientWidth,t.clientHeight),n.uniform1f(e.density,h),n.uniform1f(e.headerWidth,t.querySelector(".profile").offsetWidth),a()}return o.addEventListener("webglcontextlost",h=>{h.preventDefault(),e=null}),o.addEventListener("webglcontextrestored",()=>{e=pt(n),u()}),t.prepend(o),new ResizeObserver(u).observe(t),(h,y,E)=>{i={name:h,x:y,y:E},a()}}var K=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],St=1600,zt=1500;function vt(t,o,n){let e=[],i=0;return a=>{a<i||(e=[...e.filter(u=>a-u<o),a],!(e.length<t)&&(e=[],i=a+zt,n()))}}function Tt(t,o){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let e=K.map(({name:r})=>{let f=document.createElement("span");return f.className="finish-swatch",f.dataset.swatch=r,f}),i=document.createElement("span");i.className="finish-title",n.append(...e,i);let a=document.createElement("div");a.className="finish-label",a.setAttribute("role","status"),document.body.append(n,a);let u=0,h=()=>K.findIndex(({name:r})=>r===t.dataset.finish);function y(r){let{name:f,label:S}=K[r];t.dataset.finish=f,i.textContent=S,a.textContent=S,e.forEach((X,k)=>X.toggleAttribute("data-selected",k===r))}let E=(r=1)=>(h()+r+K.length)%K.length;function l(){a.setAttribute("data-open",""),clearTimeout(u),u=setTimeout(()=>a.removeAttribute("data-open"),St)}function p(r){y(r),l(),o.showOff()}let b=!1,M=0,z=0;function P(){clearTimeout(z),!n.hasAttribute("data-open")&&(y(h()),a.removeAttribute("data-open"),n.setAttribute("data-open",""))}function v(){b=!1,clearTimeout(z),n.removeAttribute("data-open")}let x="",L=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!o.canPlay())return;let f=r.key.toLowerCase();if(f==="z")b=!0,M=h(),z=setTimeout(P,160);else if(b&&f==="x")P(),y(E(r.shiftKey?-1:1)),o.showOff();else if(b&&f==="escape")y(M),v();else if(/^[a-z]$/.test(f)){x=(r.timeStamp-L<1500?x:"")+f,L=r.timeStamp;let S=K.findIndex(({words:X})=>X.some(k=>x.endsWith(k)));if(S<0)return;x="",p(S)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&v()}),window.addEventListener("blur",v);let g=()=>{o.canPlay()&&!b&&p(E())},w=vt(5,1e3,g),T=0,R=0;t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let f=r.clientX-R;Math.sign(f)===T?R=r.clientX:Math.abs(f)>70&&(T=Math.sign(f),R=r.clientX,w(r.timeStamp))});function F(r){if(r.target.closest("a")||!o.canPlay())return;let f=E();o.flip(()=>{y(f),l()})}t.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&o.canPlay()&&r.preventDefault()}),t.addEventListener("dblclick",F);let C=null;return t.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:f,clientX:S,clientY:X}=r,k=C&&f-C.time<320&&Math.hypot(S-C.x,X-C.y)<30;C=k?null:{time:f,x:S,y:X},k&&F(r)}),function(){let r=vt(4,1e3,g),f=0;window.addEventListener("devicemotion",({acceleration:S,timeStamp:X})=>{!S||S.x===null||Math.hypot(S.x,S.y,S.z)<15||X-f<90||(f=X,r(X))})}}var tt=300,Ct=1400,Rt=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Ft=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${Ct}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function gt(t){let o=t.createProgram();for(let[e,i]of[[t.VERTEX_SHADER,Rt],[t.FRAGMENT_SHADER,Ft]]){let a=t.createShader(e);t.shaderSource(a,i),t.compileShader(a),t.attachShader(o,a)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(o,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(e=>[e,t.getUniformLocation(o,e)]))}function Xt(t,o){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let e=n.getContext("webgl",{antialias:!1,depth:!1}),i=e&&gt(e);if(!i)return null;let a,u;function h(){if(!i||!a||!u)return;let{tiltX:l,tiltY:p,x:b,y:M,z,height:P}=u,[v,x,L,g]=[Math.sin(l),Math.cos(l),Math.sin(p),Math.cos(p)],w=[g,L*v,-L*x],T=[0,x,v],R=Math.abs(w[2])*a.halfWidth+Math.abs(T[2])*a.halfHeight;e.uniform2f(i.origin,a.originX,a.originY),e.uniform2f(i.halfSize,a.halfWidth,a.halfHeight),e.uniform3f(i.center,b,M,z),e.uniform3fv(i.axisX,w),e.uniform3fv(i.axisY,T),e.uniform1f(i.ground,P+R),e.uniform1f(i.radius,a.radius),e.uniform1f(i.canvasHeight,n.height),e.drawArrays(e.TRIANGLES,0,3)}function y(){let l=t.getBoundingClientRect(),p=document.body.getBoundingClientRect(),b=Math.floor(Math.min(tt,l.left-p.left)),M=Math.floor(Math.min(tt,l.top-p.top)),z=Math.floor(Math.min(tt,p.right-l.right)),P=Math.floor(Math.min(tt,p.bottom-l.bottom));n.width=Math.round(l.width+b+z),n.height=Math.round(l.height+M+P),n.style.cssText=`left: ${-b}px; top: ${-M}px; width: ${n.width}px; height: ${n.height}px`,e.viewport(0,0,n.width,n.height),a={originX:b+l.width/2,originY:M+l.height/2,halfWidth:l.width/2,halfHeight:l.height/2,radius:parseFloat(getComputedStyle(o).borderTopLeftRadius)},h()}n.addEventListener("webglcontextlost",l=>{l.preventDefault(),i=null}),n.addEventListener("webglcontextrestored",()=>{i=gt(e),y()}),t.prepend(n);let E=new ResizeObserver(y);return E.observe(t),E.observe(document.body),l=>{u=l,h()}}var it=18,$t=1e4,_t=2,kt=800,J=180/Math.PI,Nt=(t,o)=>Math.max(-o,Math.min(o,t));function qt({beta:t,gamma:o}){var n;let e=t/J,i=o/J,a=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/J,u=-Math.cos(e)*Math.sin(i),h=Math.sin(e),y=Math.cos(e)*Math.cos(i),E=u*Math.cos(a)-h*Math.sin(a),l=u*Math.sin(a)+h*Math.cos(a);return{side:Math.atan2(-E,Math.hypot(y,.4))*J,front:Math.atan2(l,y)*J,frontTrust:Math.min(1,Math.hypot(l,y)*2)}}function Dt(t,o){let n=window.DeviceOrientationEvent,e=null,i=0,a=null,u=!1,h=0,y=(v,x)=>(x-v+540)%360-180;function E(){e=a=null,u=!1,clearTimeout(h)}function l(){u=!0,o(0,0,!0)}function p(v){if(v.beta===null||v.gamma===null)return;let{side:x,front:L,frontTrust:g}=qt(v);if((!a||Math.hypot(x-a.side,y(a.front,L)*g)>_t)&&(a={side:x,front:L},u&&(e=null),u=!1,clearTimeout(h),h=setTimeout(l,kt)),u)return;e??(e={side:x,front:L});let w=1-Math.exp(-Math.min(100,Math.max(0,v.timeStamp-i))/$t);i=v.timeStamp;let T=C=>Nt(C*(1-w),it),R=T(x-e.side),F=T(y(e.front,L));e={side:x-R,front:L-F},o(R/it,F/it*g,!1)}let b=()=>window.addEventListener("deviceorientation",p),M=!1;async function z(){if(!M){M=!0;try{let v=await n.requestPermission();document.removeEventListener("touchend",P),v==="granted"&&b()}catch{}M=!1}}function P(v){v.target.closest("a, button")||z()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",P),z()):n&&b(),window.addEventListener("orientationchange",E),E}var It=500,ot=450,yt=950,at=2800,rt=3300,xt=36,Yt=1500,d=document.querySelector(".card-stage"),B=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),I=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(d){let t=function(){for(let s of b){let c=0,m=0;for(let A=s;A&&A!==p&&p.contains(A);A=A.offsetParent)c+=A.offsetLeft,m+=A.offsetTop;s.style.setProperty("--center-x",`${p.clientWidth/2-c}px`),s.style.setProperty("--center-y",`${p.clientHeight/2-m}px`)}},o=function(s,c,m,A){let W=s-c,N=m+W/ot,q=Math.exp(-A/ot);return[c+(W+N*A)*q,(m-N*A/ot)*q]},n=function(s){if(Y<=0)return 0;Y-=s;let c=1-Math.max(0,Y)/yt,m=c<.5?4*c**3:1-(2-2*c)**3/2;return m<.5?m*180:(H?.(),H=null,Y<=0&&($=at),m*180-180)},e=function(s){if(O<=0)return{y:0,z:0,bow:0,lift:1,lightX:0,lightY:0};O-=s;let c=rt-Math.max(0,O),m=(_,Z)=>Math.max(0,Math.min(1,(c-_)/(Z-_))),A=_=>_**3*(_*(_*6-15)+10),W=(1-m(0,800))**3,N=A(m(200,900)),q=A(m(1080,2380)**.8),U=A(m(2560,rt));return{y:-et*(1-q)-(st-et)*W,z:90*(1-N)-(xt-2)*N*(1-U),bow:-7*(1-N),lift:U,lightX:.4*Math.sin(U*Math.PI),lightY:-.9*(1-q)}},i=function(s){let c=L?Math.max(1,Math.min(s-L,64)):16;if(L=s,$>0){$-=c;let D=1-Math.max(0,$)/at,j=Math.sin(D*Math.PI)*.9;F=-Math.cos(D*Math.PI*3)*j,C=-Math.sin(D*Math.PI*3)*j,f=!1,$<=0&&u()}let m=e(c),A=F*m.lift,W=C*m.lift;if(S+=((f?420:110)-S)*(1-Math.exp(-c/180)),f)[g,T]=o(g,A,T,c),[w,R]=o(w,W,R,c);else{let D=1-Math.exp(-c/S),j=(A-g)*D,mt=(W-w)*D;g+=j,w+=mt,T=j/c,R=mt/c}!d.hasAttribute("data-focused")&&O<=0&&(r+=c/7e3*Math.PI*2);let N=Math.sin(r),q=-w*(B.matches?4:5)+m.bow,U=n(c),_=Math.sin(U*v),Z=g*(B.matches?6:9)+U,lt=g*4,ct=w*3-N*4+m.y;d.style.setProperty("--tilt-x",`${q}deg`),d.style.setProperty("--tilt-y",`${Z}deg`),d.style.setProperty("--follow-x",`${lt}px`),d.style.setProperty("--follow-y",`${ct}px`),d.style.setProperty("--push",`${m.z-Math.abs(_)*p.offsetWidth*.4}px`),d.style.setProperty("--tuck",`${m.lift*(1-Math.abs(_))}`),d.style.setProperty("--light-x",`${50+g*40}%`),d.style.setProperty("--light-y",`${50+w*40}%`);let dt=Math.hypot(g,w),ft=1-Math.exp(-dt*4),ht=ft/Math.max(dt,.001);d.style.setProperty("--foil",ft),d.style.setProperty("--foil-x",g*ht),d.style.setProperty("--foil-y",w*ht),d.style.setProperty("--portrait-shadow-x",`${g*7}px`),d.style.setProperty("--portrait-shadow-y",`${8+w*5}px`);let bt=(xt+N*5)*(1-.75*Math.min(1,Math.hypot(g,w)));M?.({tiltX:q*v,tiltY:Z*v,x:lt,y:ct,z:m.z,height:bt});let ut=D=>Math.max(-1,Math.min(1,D));z?.(d.dataset.finish,ut(g+_+m.lightX),ut(w+m.lightY)),x=requestAnimationFrame(i)},a=function(){!x&&V()&&(x=requestAnimationFrame(i))},u=function(){clearTimeout(X),$=0,f=!0,F=0,C=0},h=function(){let s=V();if(d.toggleAttribute("data-motion",s),s)t(),a();else{cancelAnimationFrame(x),Q?.(),x=L=g=w=T=R=F=C=r=$=Y=O=0,H?.(),H=null;for(let c of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])d.style.removeProperty(c)}},y=function(){G||!I.matches||(G=!0,h())},E=function(){if(!I.matches||Q)return;let s=!1;Q=Dt(d,(c,m,A)=>{s||(s=!0,wt()),y(),!(!V()||B.matches||$>0||d.hasAttribute("data-focused"))&&(f=A,F=c,C=m)})},l=function(){if(!nt()||document.hidden||(document.removeEventListener("visibilitychange",l),d.dataset.arrival="done",G||(G=I.matches),h(),!B.matches&&!I.matches))return;let s=d.getBoundingClientRect();st=Math.max(0,s.bottom)+80,et=Math.max(0,s.top+s.height*.42),O=rt},p=d.querySelector(".business-card"),b=p.querySelectorAll(".portrait, .identity, .contact, .experience-row"),M=Xt(d,p);d.toggleAttribute("data-simple-shadow",!M);let z=Pt(p);d.dataset.finish="pearl";let P=p.querySelector("h1");P.dataset.foil=P.textContent;let v=Math.PI/180,x=0,L=0,g=0,w=0,T=0,R=0,F=0,C=0,r=0,f=!1,S=110,X=0,k=!1,G=!1,Q,$=0,Y=0,H=null,O=0,st=0,et=0,nt=()=>d.dataset.arrival==="waiting",V=()=>!nt()&&(B.matches||I.matches&&G)&&k&&!document.hidden;window.addEventListener("pointermove",s=>{if(!V()||s.pointerType==="touch")return;d.removeAttribute("data-focused");let c=d.getBoundingClientRect(),m=s.clientX>=c.left&&s.clientX<=c.right&&s.clientY>=c.top&&s.clientY<=c.bottom?1:.3;F=Math.max(-1,Math.min(1,(s.clientX-c.left)/c.width*2-1))*m,C=Math.max(-1,Math.min(1,(s.clientY-c.top)/c.height*2-1))*m,$=0,f=!1,clearTimeout(X),X=setTimeout(u,It)}),document.documentElement.addEventListener("pointerleave",u),window.addEventListener("pointercancel",u),d.addEventListener("focusin",s=>{let c=s.target.matches(":focus-visible");d.toggleAttribute("data-focused",c),c&&u()}),d.addEventListener("focusout",s=>{d.contains(s.relatedTarget)||d.removeAttribute("data-focused")}),window.addEventListener("blur",u),window.addEventListener("resize",u),document.addEventListener("visibilitychange",h),B.addEventListener("change",h),I.addEventListener("change",h);let wt=Tt(d,{canPlay:()=>(B.matches||I.matches)&&!nt()&&O<=0,showOff(){y(),$=at},flip(s){y(),!(Y>0||!V())&&(u(),Y=yt,H=s)}});E(),I.addEventListener("change",E),new ResizeObserver(t).observe(p),document.fonts.ready.then(t),new IntersectionObserver(([s])=>{k=s.isIntersecting,h()}).observe(d),d.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,p.querySelector(".portrait").decode()]),new Promise(s=>{setTimeout(s,Yt)})]).then(()=>{document.addEventListener("visibilitychange",l),l()})}})();
})();
