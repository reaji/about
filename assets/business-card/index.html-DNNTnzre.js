(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let i of t)if(i.type==="childList")for(let o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(t){let i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(t){if(t.ep)return;t.ep=!0;let i=a(t);fetch(t.href,i)}})();var re=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let a=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=a,n.append(t),e.replaceChildren(n);let i=document.createElement("span");i.className="sr-only",i.setAttribute("role","status"),e.after(i);let o=(s,w)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),re.matches){s();return}let x=t.cloneNode(!0);x.classList.add("id-ghost"),x.setAttribute("aria-hidden","true");let b=t.offsetWidth;s();let M=t.offsetWidth,y=document.createElement("span");y.className="id-bar",n.append(x,y);let c=Math.max(b,M),h=(r,u)=>({clipPath:`inset(-3px ${r-u}px -3px 0)`}),E=(r,u)=>({clipPath:`inset(-3px ${r-c}px -3px ${u}px)`}),L={duration:w?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[P,A]=w?[0,c]:[c,0],[X,C]=w?[h,E]:[E,h],$=t.animate([X(M,P),X(M,A)],L);$.finished.then(()=>$.cancel(),()=>{}),x.animate([C(b,P),C(b,A)],L).finished.then(()=>x.remove(),()=>{}),y.animate({transform:[`translateX(${P}px)`,`translateX(${A}px)`]},L).finished.then(()=>y.remove(),()=>{}),y.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:L.duration,fill:"both"})},p=()=>{let s=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${s?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},f=()=>{t.textContent=a,e.classList.remove("is-copied")},g=!1,v;e.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(a)}catch{window.location.href=e.href;return}clearTimeout(v),v=setTimeout(()=>{g=!1,i.textContent="",o(f,!1)},1700),!g&&(g=!0,i.textContent="Email address saved to clipboard",o(p,!0))}})});var se={pearl:1,foil:2,secret:3,stardust:4},le=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,ce=`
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
`;function ee(e){let a=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,le],[e.FRAGMENT_SHADER,ce]]){let o=e.createShader(t);e.shaderSource(o,i),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(a,t)]))}function de(e){let a=document.createElement("canvas");a.className="card-finish",a.setAttribute("aria-hidden","true");let n=a.getContext("webgl",{antialias:!1,depth:!1}),t=n&&ee(n);if(!t)return null;let i;function o(){let f=i&&se[i.name];!t||!f||(n.uniform1f(t.mode,f),n.uniform2f(t.tilt,i.x,i.y),n.drawArrays(n.TRIANGLES,0,3))}function p(){if(!t)return;let f=Math.min(window.devicePixelRatio,2);a.width=Math.round(e.clientWidth*f),a.height=Math.round(e.clientHeight*f),n.viewport(0,0,a.width,a.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,f),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),o()}return a.addEventListener("webglcontextlost",f=>{f.preventDefault(),t=null}),a.addEventListener("webglcontextrestored",()=>{t=ee(n),p()}),e.prepend(a),new ResizeObserver(p).observe(e),(f,g,v)=>{i={name:f,x:g,y:v},o()}}var q=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],fe=1600,he=1500;function te(e,a,n){let t=[],i=0;return o=>{o<i||(t=[...t.filter(p=>o-p<a),o],!(t.length<e)&&(t=[],i=o+he,n()))}}function ue(e,a){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=q.map(({name:r})=>{let u=document.createElement("span");return u.className="finish-swatch",u.dataset.swatch=r,u}),i=document.createElement("span");i.className="finish-title",n.append(...t,i);let o=document.createElement("div");o.className="finish-label",o.setAttribute("role","status"),document.body.append(n,o);let p=0,f=()=>q.findIndex(({name:r})=>r===e.dataset.finish);function g(r){let{name:u,label:S}=q[r];e.dataset.finish=u,i.textContent=S,o.textContent=S,t.forEach((F,T)=>F.toggleAttribute("data-selected",T===r))}let v=(r=1)=>(f()+r+q.length)%q.length;function s(){o.setAttribute("data-open",""),clearTimeout(p),p=setTimeout(()=>o.removeAttribute("data-open"),fe)}function w(r){g(r),s(),a.showOff()}let x=!1,b=0,M=0;function y(){clearTimeout(M),!n.hasAttribute("data-open")&&(g(f()),o.removeAttribute("data-open"),n.setAttribute("data-open",""))}function c(){x=!1,clearTimeout(M),n.removeAttribute("data-open")}let h="",E=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!a.canPlay())return;let u=r.key.toLowerCase();if(u==="z")x=!0,b=f(),M=setTimeout(y,160);else if(x&&u==="x")y(),g(v(r.shiftKey?-1:1)),a.showOff();else if(x&&u==="escape")g(b),c();else if(/^[a-z]$/.test(u)){h=(r.timeStamp-E<1500?h:"")+u,E=r.timeStamp;let S=q.findIndex(({words:F})=>F.some(T=>h.endsWith(T)));if(S<0)return;h="",w(S)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&c()}),window.addEventListener("blur",c);let L=()=>{a.canPlay()&&!x&&w(v())},P=te(5,1e3,L),A=0,X=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let u=r.clientX-X;Math.sign(u)===A?X=r.clientX:Math.abs(u)>70&&(A=Math.sign(u),X=r.clientX,P(r.timeStamp))});function C(r){if(r.target.closest("a")||!a.canPlay())return;let u=v();a.flip(()=>{g(u),s()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&a.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",C);let $=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:u,clientX:S,clientY:F}=r,T=$&&u-$.time<320&&Math.hypot(S-$.x,F-$.y)<30;$=T?null:{time:u,x:S,y:F},T&&C(r)}),function(){let r=te(4,1e3,L),u=0;window.addEventListener("devicemotion",({acceleration:S,timeStamp:F})=>{!S||S.x===null||Math.hypot(S.x,S.y,S.z)<15||F-u<90||(u=F,r(F))})}}var K=300,me=1400,pe=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,ve=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${me}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function ne(e){let a=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,pe],[e.FRAGMENT_SHADER,ve]]){let o=e.createShader(t);e.shaderSource(o,i),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(a,t)]))}function ge(e,a){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),i=t&&ne(t);if(!i)return null;let o,p;function f(){if(!i||!o||!p)return;let{tiltX:s,tiltY:w,x,y:b,height:M}=p,[y,c,h,E]=[Math.sin(s),Math.cos(s),Math.sin(w),Math.cos(w)],L=[E,h*y,-h*c],P=[0,c,y],A=Math.abs(L[2])*o.halfWidth+Math.abs(P[2])*o.halfHeight;t.uniform2f(i.origin,o.originX,o.originY),t.uniform2f(i.halfSize,o.halfWidth,o.halfHeight),t.uniform3f(i.center,x,b,0),t.uniform3fv(i.axisX,L),t.uniform3fv(i.axisY,P),t.uniform1f(i.ground,M+A),t.uniform1f(i.radius,o.radius),t.uniform1f(i.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function g(){let s=e.getBoundingClientRect(),w=document.body.getBoundingClientRect(),x=Math.floor(Math.min(K,s.left-w.left)),b=Math.floor(Math.min(K,s.top-w.top)),M=Math.floor(Math.min(K,w.right-s.right)),y=Math.floor(Math.min(K,w.bottom-s.bottom));n.width=Math.round(s.width+x+M),n.height=Math.round(s.height+b+y),n.style.cssText=`left: ${-x}px; top: ${-b}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),o={originX:x+s.width/2,originY:b+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,radius:parseFloat(getComputedStyle(a).borderTopLeftRadius)},f()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),i=null}),n.addEventListener("webglcontextrestored",()=>{i=ne(t),g()}),e.prepend(n);let v=new ResizeObserver(g);return v.observe(e),v.observe(document.body),s=>{p=s,f()}}var G=18,xe=1e4,ye=2,we=800,U=180/Math.PI,be=(e,a)=>Math.max(-a,Math.min(a,e));function Me({beta:e,gamma:a}){var n;let t=e/U,i=a/U,o=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/U,p=-Math.cos(t)*Math.sin(i),f=Math.sin(t),g=Math.cos(t)*Math.cos(i),v=p*Math.cos(o)-f*Math.sin(o),s=p*Math.sin(o)+f*Math.cos(o);return{side:Math.atan2(-v,Math.hypot(g,.4))*U,front:Math.atan2(s,g)*U,frontTrust:Math.min(1,Math.hypot(s,g)*2)}}function Ae(e,a){let n=window.DeviceOrientationEvent,t=null,i=0,o=null,p=!1,f=0,g=(c,h)=>(h-c+540)%360-180;function v(){t=o=null,p=!1,clearTimeout(f)}function s(){p=!0,a(0,0,!0)}function w(c){if(c.beta===null||c.gamma===null)return;let{side:h,front:E,frontTrust:L}=Me(c);if((!o||Math.hypot(h-o.side,g(o.front,E)*L)>ye)&&(o={side:h,front:E},p&&(t=null),p=!1,clearTimeout(f),f=setTimeout(s,we)),p)return;t??(t={side:h,front:E});let P=1-Math.exp(-Math.min(100,Math.max(0,c.timeStamp-i))/xe);i=c.timeStamp;let A=$=>be($*(1-P),G),X=A(h-t.side),C=A(g(t.front,E));t={side:h-X,front:E-C},a(X/G,C/G*L,!1)}let x=()=>window.addEventListener("deviceorientation",w),b=!1;async function M(){if(!b){b=!0;try{let c=await n.requestPermission();document.removeEventListener("touchend",y),c==="granted"&&x()}catch{}b=!1}}function y(c){c.target.closest("a, button")||M()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",y),M()):n&&x(),window.addEventListener("orientationchange",v),v}var Ee=500,V=450,oe=950,j=2800,m=document.querySelector(".card-stage"),I=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),Y=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(m){let e=function(){for(let d of s){let l=0,R=0;for(let z=d;z&&z!==v&&v.contains(z);z=z.offsetParent)l+=z.offsetLeft,R+=z.offsetTop;d.style.setProperty("--center-x",`${v.clientWidth/2-l}px`),d.style.setProperty("--center-y",`${v.clientHeight/2-R}px`)}},a=function(d,l,R,z){let H=d-l,W=R+H/V,O=Math.exp(-z/V);return[l+(H+W*z)*O,(R-W*z/V)*O]},n=function(d){if(N<=0)return 0;N-=d;let l=1-Math.max(0,N)/oe,R=l<.5?4*l**3:1-(2-2*l)**3/2;return R<.5?R*180:(k?.(),k=null,N<=0&&(T=j),R*180-180)},t=function(d){let l=y?Math.max(1,Math.min(d-y,64)):16;if(y=d,T>0){T-=l;let _=1-Math.max(0,T)/j,B=Math.sin(_*Math.PI)*.9;P=-Math.cos(_*Math.PI*3)*B,A=-Math.sin(_*Math.PI*3)*B,C=!1,T<=0&&o()}if($+=((C?420:110)-$)*(1-Math.exp(-l/180)),C)[c,E]=a(c,P,E,l),[h,L]=a(h,A,L,l);else{let _=1-Math.exp(-l/$),B=(P-c)*_,Z=(A-h)*_;c+=B,h+=Z,E=B/l,L=Z/l}m.hasAttribute("data-focused")||(X+=l/7e3*Math.PI*2);let R=Math.sin(X),z=-h*(I.matches?4:5),H=n(l),W=Math.sin(H*b),O=c*(I.matches?6:9)+H,J=c*4,Q=h*3-R*4;m.style.setProperty("--tilt-x",`${z}deg`),m.style.setProperty("--tilt-y",`${O}deg`),m.style.setProperty("--follow-x",`${J}px`),m.style.setProperty("--follow-y",`${Q}px`),m.style.setProperty("--push",`${-Math.abs(W)*v.offsetWidth*.4}px`),m.style.setProperty("--tuck",`${1-Math.abs(W)}`),m.style.setProperty("--light-x",`${50+c*40}%`),m.style.setProperty("--light-y",`${50+h*40}%`),m.style.setProperty("--portrait-shadow-x",`${c*7}px`),m.style.setProperty("--portrait-shadow-y",`${8+h*5}px`);let ae=(36+R*5)*(1-.75*Math.min(1,Math.hypot(c,h)));w?.({tiltX:z*b,tiltY:O*b,x:J,y:Q,height:ae}),x?.(m.dataset.finish,Math.max(-1,Math.min(1,c+W)),h),M=requestAnimationFrame(t)},i=function(){!M&&D()&&(M=requestAnimationFrame(t))},o=function(){clearTimeout(r),T=0,C=!0,P=0,A=0},p=function(){let d=D();if(m.toggleAttribute("data-motion",d),d)e(),i();else{cancelAnimationFrame(M),F?.(),M=y=c=h=E=L=P=A=X=T=N=0,k?.(),k=null;for(let l of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--portrait-shadow-x","--portrait-shadow-y"])m.style.removeProperty(l)}},f=function(){S||!Y.matches||(S=!0,p())},g=function(){if(!Y.matches||F)return;let d=!1;F=Ae(m,(l,R,z)=>{d||(d=!0,ie()),f(),!(!D()||I.matches||T>0||m.hasAttribute("data-focused"))&&(C=z,P=l,A=R)})},v=m.querySelector(".business-card"),s=v.querySelectorAll(".portrait, .identity, .contact, .experience-row"),w=ge(m,v);m.toggleAttribute("data-simple-shadow",!w);let x=de(v);m.dataset.finish="pearl";let b=Math.PI/180,M=0,y=0,c=0,h=0,E=0,L=0,P=0,A=0,X=0,C=!1,$=110,r=0,u=!1,S=!1,F,T=0,N=0,k=null,D=()=>(I.matches||Y.matches&&S)&&u&&!document.hidden;window.addEventListener("pointermove",d=>{if(!D()||d.pointerType==="touch")return;m.removeAttribute("data-focused");let l=m.getBoundingClientRect(),R=d.clientX>=l.left&&d.clientX<=l.right&&d.clientY>=l.top&&d.clientY<=l.bottom?1:.3;P=Math.max(-1,Math.min(1,(d.clientX-l.left)/l.width*2-1))*R,A=Math.max(-1,Math.min(1,(d.clientY-l.top)/l.height*2-1))*R,T=0,C=!1,clearTimeout(r),r=setTimeout(o,Ee)}),document.documentElement.addEventListener("pointerleave",o),window.addEventListener("pointercancel",o),m.addEventListener("focusin",d=>{let l=d.target.matches(":focus-visible");m.toggleAttribute("data-focused",l),l&&o()}),m.addEventListener("focusout",d=>{m.contains(d.relatedTarget)||m.removeAttribute("data-focused")}),window.addEventListener("blur",o),window.addEventListener("resize",o),document.addEventListener("visibilitychange",p),I.addEventListener("change",p),Y.addEventListener("change",p);let ie=ue(m,{canPlay:()=>I.matches||Y.matches,showOff(){f(),T=j},flip(d){f(),!(N>0||!D())&&(o(),N=oe,k=d)}});g(),Y.addEventListener("change",g),new ResizeObserver(e).observe(v),document.fonts.ready.then(e),new IntersectionObserver(([d])=>{u=d.isIntersecting,p()}).observe(m)}})();
})();
