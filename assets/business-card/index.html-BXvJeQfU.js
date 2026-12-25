(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let i of t)if(i.type==="childList")for(let o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(t){let i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(t){if(t.ep)return;t.ep=!0;let i=a(t);fetch(t.href,i)}})();var ce=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let a=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=a,n.append(t),e.replaceChildren(n);let i=document.createElement("span");i.className="sr-only",i.setAttribute("role","status"),e.after(i);let o=(s,w)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),ce.matches){s();return}let x=t.cloneNode(!0);x.classList.add("id-ghost"),x.setAttribute("aria-hidden","true");let b=t.offsetWidth;s();let M=t.offsetWidth,y=document.createElement("span");y.className="id-bar",n.append(x,y);let l=Math.max(b,M),d=(r,m)=>({clipPath:`inset(-3px ${r-m}px -3px 0)`}),E=(r,m)=>({clipPath:`inset(-3px ${r-l}px -3px ${m}px)`}),L={duration:w?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[P,A]=w?[0,l]:[l,0],[X,C]=w?[d,E]:[E,d],$=t.animate([X(M,P),X(M,A)],L);$.finished.then(()=>$.cancel(),()=>{}),x.animate([C(b,P),C(b,A)],L).finished.then(()=>x.remove(),()=>{}),y.animate({transform:[`translateX(${P}px)`,`translateX(${A}px)`]},L).finished.then(()=>y.remove(),()=>{}),y.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:L.duration,fill:"both"})},p=()=>{let s=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${s?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},u=()=>{t.textContent=a,e.classList.remove("is-copied")},g=!1,v;e.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(a)}catch{window.location.href=e.href;return}clearTimeout(v),v=setTimeout(()=>{g=!1,i.textContent="",o(u,!1)},1700),!g&&(g=!0,i.textContent="Email address saved to clipboard",o(p,!0))}})});var de={pearl:1,foil:2,secret:3,stardust:4},fe=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,he=`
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
`;function ne(e){let a=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,fe],[e.FRAGMENT_SHADER,he]]){let o=e.createShader(t);e.shaderSource(o,i),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(a,t)]))}function ue(e){let a=document.createElement("canvas");a.className="card-finish",a.setAttribute("aria-hidden","true");let n=a.getContext("webgl",{antialias:!1,depth:!1}),t=n&&ne(n);if(!t)return null;let i;function o(){let u=i&&de[i.name];!t||!u||(n.uniform1f(t.mode,u),n.uniform2f(t.tilt,i.x,i.y),n.drawArrays(n.TRIANGLES,0,3))}function p(){if(!t)return;let u=Math.min(window.devicePixelRatio,2);a.width=Math.round(e.clientWidth*u),a.height=Math.round(e.clientHeight*u),n.viewport(0,0,a.width,a.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,u),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),o()}return a.addEventListener("webglcontextlost",u=>{u.preventDefault(),t=null}),a.addEventListener("webglcontextrestored",()=>{t=ne(n),p()}),e.prepend(a),new ResizeObserver(p).observe(e),(u,g,v)=>{i={name:u,x:g,y:v},o()}}var q=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],me=1600,pe=1500;function oe(e,a,n){let t=[],i=0;return o=>{o<i||(t=[...t.filter(p=>o-p<a),o],!(t.length<e)&&(t=[],i=o+pe,n()))}}function ve(e,a){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=q.map(({name:r})=>{let m=document.createElement("span");return m.className="finish-swatch",m.dataset.swatch=r,m}),i=document.createElement("span");i.className="finish-title",n.append(...t,i);let o=document.createElement("div");o.className="finish-label",o.setAttribute("role","status"),document.body.append(n,o);let p=0,u=()=>q.findIndex(({name:r})=>r===e.dataset.finish);function g(r){let{name:m,label:S}=q[r];e.dataset.finish=m,i.textContent=S,o.textContent=S,t.forEach((F,T)=>F.toggleAttribute("data-selected",T===r))}let v=(r=1)=>(u()+r+q.length)%q.length;function s(){o.setAttribute("data-open",""),clearTimeout(p),p=setTimeout(()=>o.removeAttribute("data-open"),me)}function w(r){g(r),s(),a.showOff()}let x=!1,b=0,M=0;function y(){clearTimeout(M),!n.hasAttribute("data-open")&&(g(u()),o.removeAttribute("data-open"),n.setAttribute("data-open",""))}function l(){x=!1,clearTimeout(M),n.removeAttribute("data-open")}let d="",E=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!a.canPlay())return;let m=r.key.toLowerCase();if(m==="z")x=!0,b=u(),M=setTimeout(y,160);else if(x&&m==="x")y(),g(v(r.shiftKey?-1:1)),a.showOff();else if(x&&m==="escape")g(b),l();else if(/^[a-z]$/.test(m)){d=(r.timeStamp-E<1500?d:"")+m,E=r.timeStamp;let S=q.findIndex(({words:F})=>F.some(T=>d.endsWith(T)));if(S<0)return;d="",w(S)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&l()}),window.addEventListener("blur",l);let L=()=>{a.canPlay()&&!x&&w(v())},P=oe(5,1e3,L),A=0,X=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let m=r.clientX-X;Math.sign(m)===A?X=r.clientX:Math.abs(m)>70&&(A=Math.sign(m),X=r.clientX,P(r.timeStamp))});function C(r){if(r.target.closest("a")||!a.canPlay())return;let m=v();a.flip(()=>{g(m),s()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&a.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",C);let $=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:m,clientX:S,clientY:F}=r,T=$&&m-$.time<320&&Math.hypot(S-$.x,F-$.y)<30;$=T?null:{time:m,x:S,y:F},T&&C(r)}),function(){let r=oe(4,1e3,L),m=0;window.addEventListener("devicemotion",({acceleration:S,timeStamp:F})=>{!S||S.x===null||Math.hypot(S.x,S.y,S.z)<15||F-m<90||(m=F,r(F))})}}var K=300,ge=1400,xe=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,ye=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${ge}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function ie(e){let a=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,xe],[e.FRAGMENT_SHADER,ye]]){let o=e.createShader(t);e.shaderSource(o,i),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(a,t)]))}function we(e,a){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),i=t&&ie(t);if(!i)return null;let o,p;function u(){if(!i||!o||!p)return;let{tiltX:s,tiltY:w,x,y:b,height:M}=p,[y,l,d,E]=[Math.sin(s),Math.cos(s),Math.sin(w),Math.cos(w)],L=[E,d*y,-d*l],P=[0,l,y],A=Math.abs(L[2])*o.halfWidth+Math.abs(P[2])*o.halfHeight;t.uniform2f(i.origin,o.originX,o.originY),t.uniform2f(i.halfSize,o.halfWidth,o.halfHeight),t.uniform3f(i.center,x,b,0),t.uniform3fv(i.axisX,L),t.uniform3fv(i.axisY,P),t.uniform1f(i.ground,M+A),t.uniform1f(i.radius,o.radius),t.uniform1f(i.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function g(){let s=e.getBoundingClientRect(),w=document.body.getBoundingClientRect(),x=Math.floor(Math.min(K,s.left-w.left)),b=Math.floor(Math.min(K,s.top-w.top)),M=Math.floor(Math.min(K,w.right-s.right)),y=Math.floor(Math.min(K,w.bottom-s.bottom));n.width=Math.round(s.width+x+M),n.height=Math.round(s.height+b+y),n.style.cssText=`left: ${-x}px; top: ${-b}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),o={originX:x+s.width/2,originY:b+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,radius:parseFloat(getComputedStyle(a).borderTopLeftRadius)},u()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),i=null}),n.addEventListener("webglcontextrestored",()=>{i=ie(t),g()}),e.prepend(n);let v=new ResizeObserver(g);return v.observe(e),v.observe(document.body),s=>{p=s,u()}}var V=18,be=1e4,Me=2,Ae=800,U=180/Math.PI,Ee=(e,a)=>Math.max(-a,Math.min(a,e));function Le({beta:e,gamma:a}){var n;let t=e/U,i=a/U,o=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/U,p=-Math.cos(t)*Math.sin(i),u=Math.sin(t),g=Math.cos(t)*Math.cos(i),v=p*Math.cos(o)-u*Math.sin(o),s=p*Math.sin(o)+u*Math.cos(o);return{side:Math.atan2(-v,Math.hypot(g,.4))*U,front:Math.atan2(s,g)*U,frontTrust:Math.min(1,Math.hypot(s,g)*2)}}function Pe(e,a){let n=window.DeviceOrientationEvent,t=null,i=0,o=null,p=!1,u=0,g=(l,d)=>(d-l+540)%360-180;function v(){t=o=null,p=!1,clearTimeout(u)}function s(){p=!0,a(0,0,!0)}function w(l){if(l.beta===null||l.gamma===null)return;let{side:d,front:E,frontTrust:L}=Le(l);if((!o||Math.hypot(d-o.side,g(o.front,E)*L)>Me)&&(o={side:d,front:E},p&&(t=null),p=!1,clearTimeout(u),u=setTimeout(s,Ae)),p)return;t??(t={side:d,front:E});let P=1-Math.exp(-Math.min(100,Math.max(0,l.timeStamp-i))/be);i=l.timeStamp;let A=$=>Ee($*(1-P),V),X=A(d-t.side),C=A(g(t.front,E));t={side:d-X,front:E-C},a(X/V,C/V*L,!1)}let x=()=>window.addEventListener("deviceorientation",w),b=!1;async function M(){if(!b){b=!0;try{let l=await n.requestPermission();document.removeEventListener("touchend",y),l==="granted"&&x()}catch{}b=!1}}function y(l){l.target.closest("a, button")||M()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",y),M()):n&&x(),window.addEventListener("orientationchange",v),v}var Se=500,j=450,ae=950,J=2800,h=document.querySelector(".card-stage"),Y=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),D=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(h){let e=function(){for(let f of s){let c=0,R=0;for(let z=f;z&&z!==v&&v.contains(z);z=z.offsetParent)c+=z.offsetLeft,R+=z.offsetTop;f.style.setProperty("--center-x",`${v.clientWidth/2-c}px`),f.style.setProperty("--center-y",`${v.clientHeight/2-R}px`)}},a=function(f,c,R,z){let I=f-c,W=R+I/j,O=Math.exp(-z/j);return[c+(I+W*z)*O,(R-W*z/j)*O]},n=function(f){if(N<=0)return 0;N-=f;let c=1-Math.max(0,N)/ae,R=c<.5?4*c**3:1-(2-2*c)**3/2;return R<.5?R*180:(k?.(),k=null,N<=0&&(T=J),R*180-180)},t=function(f){let c=y?Math.max(1,Math.min(f-y,64)):16;if(y=f,T>0){T-=c;let _=1-Math.max(0,T)/J,B=Math.sin(_*Math.PI)*.9;P=-Math.cos(_*Math.PI*3)*B,A=-Math.sin(_*Math.PI*3)*B,C=!1,T<=0&&o()}if($+=((C?420:110)-$)*(1-Math.exp(-c/180)),C)[l,E]=a(l,P,E,c),[d,L]=a(d,A,L,c);else{let _=1-Math.exp(-c/$),B=(P-l)*_,te=(A-d)*_;l+=B,d+=te,E=B/c,L=te/c}h.hasAttribute("data-focused")||(X+=c/7e3*Math.PI*2);let R=Math.sin(X),z=-d*(Y.matches?4:5),I=n(c),W=Math.sin(I*b),O=l*(Y.matches?6:9)+I,Q=l*4,Z=d*3-R*4;h.style.setProperty("--tilt-x",`${z}deg`),h.style.setProperty("--tilt-y",`${O}deg`),h.style.setProperty("--follow-x",`${Q}px`),h.style.setProperty("--follow-y",`${Z}px`),h.style.setProperty("--push",`${-Math.abs(W)*v.offsetWidth*.4}px`),h.style.setProperty("--tuck",`${1-Math.abs(W)}`),h.style.setProperty("--light-x",`${50+l*40}%`),h.style.setProperty("--light-y",`${50+d*40}%`);let G=Math.hypot(l,d),se=Math.max(0,-2*l*d)/Math.max(G**2,.001),ee=(1-Math.exp(-G*4))/Math.max(G,.001)*42*(1-.35*se);h.style.setProperty("--foil-x",`${50+l*ee}%`),h.style.setProperty("--foil-y",`${50+d*ee}%`),h.style.setProperty("--portrait-shadow-x",`${l*7}px`),h.style.setProperty("--portrait-shadow-y",`${8+d*5}px`);let le=(36+R*5)*(1-.75*Math.min(1,Math.hypot(l,d)));w?.({tiltX:z*b,tiltY:O*b,x:Q,y:Z,height:le}),x?.(h.dataset.finish,Math.max(-1,Math.min(1,l+W)),d),M=requestAnimationFrame(t)},i=function(){!M&&H()&&(M=requestAnimationFrame(t))},o=function(){clearTimeout(r),T=0,C=!0,P=0,A=0},p=function(){let f=H();if(h.toggleAttribute("data-motion",f),f)e(),i();else{cancelAnimationFrame(M),F?.(),M=y=l=d=E=L=P=A=X=T=N=0,k?.(),k=null;for(let c of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])h.style.removeProperty(c)}},u=function(){S||!D.matches||(S=!0,p())},g=function(){if(!D.matches||F)return;let f=!1;F=Pe(h,(c,R,z)=>{f||(f=!0,re()),u(),!(!H()||Y.matches||T>0||h.hasAttribute("data-focused"))&&(C=z,P=c,A=R)})},v=h.querySelector(".business-card"),s=v.querySelectorAll(".portrait, .identity, .contact, .experience-row"),w=we(h,v);h.toggleAttribute("data-simple-shadow",!w);let x=ue(v);h.dataset.finish="pearl";let b=Math.PI/180,M=0,y=0,l=0,d=0,E=0,L=0,P=0,A=0,X=0,C=!1,$=110,r=0,m=!1,S=!1,F,T=0,N=0,k=null,H=()=>(Y.matches||D.matches&&S)&&m&&!document.hidden;window.addEventListener("pointermove",f=>{if(!H()||f.pointerType==="touch")return;h.removeAttribute("data-focused");let c=h.getBoundingClientRect(),R=f.clientX>=c.left&&f.clientX<=c.right&&f.clientY>=c.top&&f.clientY<=c.bottom?1:.3;P=Math.max(-1,Math.min(1,(f.clientX-c.left)/c.width*2-1))*R,A=Math.max(-1,Math.min(1,(f.clientY-c.top)/c.height*2-1))*R,T=0,C=!1,clearTimeout(r),r=setTimeout(o,Se)}),document.documentElement.addEventListener("pointerleave",o),window.addEventListener("pointercancel",o),h.addEventListener("focusin",f=>{let c=f.target.matches(":focus-visible");h.toggleAttribute("data-focused",c),c&&o()}),h.addEventListener("focusout",f=>{h.contains(f.relatedTarget)||h.removeAttribute("data-focused")}),window.addEventListener("blur",o),window.addEventListener("resize",o),document.addEventListener("visibilitychange",p),Y.addEventListener("change",p),D.addEventListener("change",p);let re=ve(h,{canPlay:()=>Y.matches||D.matches,showOff(){u(),T=J},flip(f){u(),!(N>0||!H())&&(o(),N=ae,k=f)}});g(),D.addEventListener("change",g),new ResizeObserver(e).observe(v),document.fonts.ready.then(e),new IntersectionObserver(([f])=>{m=f.isIntersecting,p()}).observe(h)}})();
})();
