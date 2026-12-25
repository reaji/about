(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let o of t)if(o.type==="childList")for(let i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(t){let o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(t){if(t.ep)return;t.ep=!0;let o=a(t);fetch(t.href,o)}})();var oe=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let a=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=a,n.append(t),e.replaceChildren(n);let o=document.createElement("span");o.className="sr-only",o.setAttribute("role","status"),e.after(o);let i=(s,M)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),oe.matches){s();return}let x=t.cloneNode(!0);x.classList.add("id-ghost"),x.setAttribute("aria-hidden","true");let y=t.offsetWidth;s();let A=t.offsetWidth,v=document.createElement("span");v.className="id-bar",n.append(x,v);let c=Math.max(y,A),g=(r,l)=>({clipPath:`inset(-3px ${r-l}px -3px 0)`}),b=(r,l)=>({clipPath:`inset(-3px ${r-c}px -3px ${l}px)`}),P={duration:M?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[S,T]=M?[0,c]:[c,0],[C,$]=M?[g,b]:[b,g],R=t.animate([C(A,S),C(A,T)],P);R.finished.then(()=>R.cancel(),()=>{}),x.animate([$(y,S),$(y,T)],P).finished.then(()=>x.remove(),()=>{}),v.animate({transform:[`translateX(${S}px)`,`translateX(${T}px)`]},P).finished.then(()=>v.remove(),()=>{}),v.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:P.duration,fill:"both"})},p=()=>{let s=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${s?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},u=()=>{t.textContent=a,e.classList.remove("is-copied")},d=!1,E;e.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(a)}catch{window.location.href=e.href;return}clearTimeout(E),E=setTimeout(()=>{d=!1,o.textContent="",i(u,!1)},1700),!d&&(d=!0,o.textContent="Email address saved to clipboard",i(p,!0))}})});var ie={pearl:1,foil:2,secret:3,stardust:4},ae=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,re=`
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
`;function j(e){let a=e.createProgram();for(let[t,o]of[[e.VERTEX_SHADER,ae],[e.FRAGMENT_SHADER,re]]){let i=e.createShader(t);e.shaderSource(i,o),e.compileShader(i),e.attachShader(a,i)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(a,t)]))}function se(e){let a=document.createElement("canvas");a.className="card-finish",a.setAttribute("aria-hidden","true");let n=a.getContext("webgl",{antialias:!1,depth:!1}),t=n&&j(n);if(!t)return null;let o;function i(){let u=o&&ie[o.name];!t||!u||(n.uniform1f(t.mode,u),n.uniform2f(t.tilt,o.x,o.y),n.drawArrays(n.TRIANGLES,0,3))}function p(){if(!t)return;let u=Math.min(window.devicePixelRatio,2);a.width=Math.round(e.clientWidth*u),a.height=Math.round(e.clientHeight*u),n.viewport(0,0,a.width,a.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,u),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),i()}return a.addEventListener("webglcontextlost",u=>{u.preventDefault(),t=null}),a.addEventListener("webglcontextrestored",()=>{t=j(n),p()}),e.prepend(a),new ResizeObserver(p).observe(e),(u,d,E)=>{o={name:u,x:d,y:E},i()}}var N=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],le=1600,ce=1500;function J(e,a,n){let t=[],o=0;return i=>{i<o||(t=[...t.filter(p=>i-p<a),i],!(t.length<e)&&(t=[],o=i+ce,n()))}}function de(e,a){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=N.map(({name:r})=>{let l=document.createElement("span");return l.className="finish-swatch",l.dataset.swatch=r,l}),o=document.createElement("span");o.className="finish-title",n.append(...t,o);let i=document.createElement("div");i.className="finish-label",i.setAttribute("role","status"),document.body.append(n,i);let p=0,u=()=>N.findIndex(({name:r})=>r===e.dataset.finish);function d(r){let{name:l,label:w}=N[r];e.dataset.finish=l,o.textContent=w,i.textContent=w,t.forEach((L,F)=>L.toggleAttribute("data-selected",F===r))}let E=(r=1)=>(u()+r+N.length)%N.length;function s(){i.setAttribute("data-open",""),clearTimeout(p),p=setTimeout(()=>i.removeAttribute("data-open"),le)}function M(r){d(r),s(),a.showOff()}let x=!1,y=0,A=0;function v(){clearTimeout(A),!n.hasAttribute("data-open")&&(d(u()),i.removeAttribute("data-open"),n.setAttribute("data-open",""))}function c(){x=!1,clearTimeout(A),n.removeAttribute("data-open")}let g="",b=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!a.canPlay())return;let l=r.key.toLowerCase();if(l==="z")x=!0,y=u(),A=setTimeout(v,160);else if(x&&l==="x")v(),d(E(r.shiftKey?-1:1)),a.showOff();else if(x&&l==="escape")d(y),c();else if(/^[a-z]$/.test(l)){g=(r.timeStamp-b<1500?g:"")+l,b=r.timeStamp;let w=N.findIndex(({words:L})=>L.some(F=>g.endsWith(F)));if(w<0)return;g="",M(w)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&c()}),window.addEventListener("blur",c);let P=()=>{a.canPlay()&&!x&&M(E())},S=J(5,1e3,P),T=0,C=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let l=r.clientX-C;Math.sign(l)===T?C=r.clientX:Math.abs(l)>70&&(T=Math.sign(l),C=r.clientX,S(r.timeStamp))});function $(r){if(r.target.closest("a")||!a.canPlay())return;let l=E();a.flip(()=>{d(l),s()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&a.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",$);let R=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:l,clientX:w,clientY:L}=r,F=R&&l-R.time<320&&Math.hypot(w-R.x,L-R.y)<30;R=F?null:{time:l,x:w,y:L},F&&$(r)}),function(){let r=J(4,1e3,P),l=0;window.addEventListener("devicemotion",({acceleration:w,timeStamp:L})=>{!w||w.x===null||Math.hypot(w.x,w.y,w.z)<15||L-l<90||(l=L,r(L))})}}var W=300,fe=1400,he=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,ue=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${fe}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function Q(e){let a=e.createProgram();for(let[t,o]of[[e.VERTEX_SHADER,he],[e.FRAGMENT_SHADER,ue]]){let i=e.createShader(t);e.shaderSource(i,o),e.compileShader(i),e.attachShader(a,i)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(a,t)]))}function me(e,a){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),o=t&&Q(t);if(!o)return null;let i,p;function u(){if(!o||!i||!p)return;let{tiltX:s,tiltY:M,x,y,height:A}=p,[v,c,g,b]=[Math.sin(s),Math.cos(s),Math.sin(M),Math.cos(M)],P=[b,g*v,-g*c],S=[0,c,v],T=Math.abs(P[2])*i.halfWidth+Math.abs(S[2])*i.halfHeight;t.uniform2f(o.origin,i.originX,i.originY),t.uniform2f(o.halfSize,i.halfWidth,i.halfHeight),t.uniform3f(o.center,x,y,0),t.uniform3fv(o.axisX,P),t.uniform3fv(o.axisY,S),t.uniform1f(o.ground,A+T),t.uniform1f(o.radius,i.radius),t.uniform1f(o.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function d(){let s=e.getBoundingClientRect(),M=document.body.getBoundingClientRect(),x=Math.floor(Math.min(W,s.left-M.left)),y=Math.floor(Math.min(W,s.top-M.top)),A=Math.floor(Math.min(W,M.right-s.right)),v=Math.floor(Math.min(W,M.bottom-s.bottom));n.width=Math.round(s.width+x+A),n.height=Math.round(s.height+y+v),n.style.cssText=`left: ${-x}px; top: ${-y}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),i={originX:x+s.width/2,originY:y+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,radius:parseFloat(getComputedStyle(a).borderTopLeftRadius)},u()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),o=null}),n.addEventListener("webglcontextrestored",()=>{o=Q(t),d()}),e.prepend(n);let E=new ResizeObserver(d);return E.observe(e),E.observe(document.body),s=>{p=s,u()}}var H=18,pe=1e4,ve=2,ge=800,q=180/Math.PI,xe=(e,a)=>Math.max(-a,Math.min(a,e));function ye({beta:e,gamma:a}){var n;let t=e/q,o=a/q,i=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/q,p=-Math.cos(t)*Math.sin(o),u=Math.sin(t),d=Math.cos(t)*Math.cos(o),E=p*Math.cos(i)-u*Math.sin(i),s=p*Math.sin(i)+u*Math.cos(i);return{side:Math.atan2(-E,Math.hypot(d,.4))*q,front:Math.atan2(s,d)*q,frontTrust:Math.min(1,Math.hypot(s,d)*2)}}function we(e,a){let n=window.DeviceOrientationEvent,t=null,o=0,i=null,p=!1,u=0,d=(c,g)=>(g-c+540)%360-180;function E(){t=i=null,p=!1,clearTimeout(u)}function s(){p=!0,a(0,0,!0)}function M(c){if(c.beta===null||c.gamma===null)return;let{side:g,front:b,frontTrust:P}=ye(c);if((!i||Math.hypot(g-i.side,d(i.front,b)*P)>ve)&&(i={side:g,front:b},p&&(t=null),p=!1,clearTimeout(u),u=setTimeout(s,ge)),p)return;t??(t={side:g,front:b});let S=1-Math.exp(-Math.min(100,Math.max(0,c.timeStamp-o))/pe);o=c.timeStamp;let T=R=>xe(R*(1-S),H),C=T(g-t.side),$=T(d(t.front,b));t={side:g-C,front:b-$},a(C/H,$/H*P,!1)}let x=()=>window.addEventListener("deviceorientation",M),y=!1;async function A(){if(!y){y=!0;try{let c=await n.requestPermission();document.removeEventListener("touchend",v),c==="granted"&&x()}catch{}y=!1}}function v(c){c.target.closest("a, button")||A()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",v),A()):n&&x(),window.addEventListener("orientationchange",E),E}var be=500,Z=950,I=2800,h=document.querySelector(".card-stage"),X=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),k=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(h){let e=function(){for(let f of E){let m=0,z=0;for(let _=f;_&&_!==d&&d.contains(_);_=_.offsetParent)m+=_.offsetLeft,z+=_.offsetTop;f.style.setProperty("--center-x",`${d.clientWidth/2-m}px`),f.style.setProperty("--center-y",`${d.clientHeight/2-z}px`)}},a=function(f){if(w<=0)return 0;w-=f;let m=1-Math.max(0,w)/Z,z=m<.5?4*m**3:1-(2-2*m)**3/2;return z<.5?z*180:(L?.(),L=null,w<=0&&(l=I),z*180-180)},n=function(f){let m=A?Math.min(f-A,64):16;if(A=f,l>0){l-=m;let D=1-Math.max(0,l)/I,V=Math.sin(D*Math.PI)*.9;g=-Math.cos(D*Math.PI*3)*V,b=-Math.sin(D*Math.PI*3)*V,S=!1,l<=0&&o()}T+=((S?ee():110)-T)*(1-Math.exp(-m/180));let z=1-Math.exp(-m/T);v+=(g-v)*z,c+=(b-c)*z,h.hasAttribute("data-focused")||(P+=m/7e3*Math.PI*2);let _=Math.sin(P),O=-c*(X.matches?4:5),B=a(m),Y=Math.sin(B*x),U=v*(X.matches?6:9)+B,K=v*4,G=c*3-_*4;h.style.setProperty("--tilt-x",`${O}deg`),h.style.setProperty("--tilt-y",`${U}deg`),h.style.setProperty("--follow-x",`${K}px`),h.style.setProperty("--follow-y",`${G}px`),h.style.setProperty("--push",`${-Math.abs(Y)*d.offsetWidth*.4}px`),h.style.setProperty("--tuck",`${1-Math.abs(Y)}`),h.style.setProperty("--light-x",`${50+v*40}%`),h.style.setProperty("--light-y",`${50+c*40}%`),h.style.setProperty("--portrait-shadow-x",`${v*7}px`),h.style.setProperty("--portrait-shadow-y",`${8+c*5}px`);let ne=(36+_*5)*(1-.75*Math.min(1,Math.hypot(v,c)));s?.({tiltX:O*x,tiltY:U*x,x:K,y:G,height:ne}),M?.(h.dataset.finish,Math.max(-1,Math.min(1,v+Y)),c),y=requestAnimationFrame(n)},t=function(){!y&&F()&&(y=requestAnimationFrame(n))},o=function(){clearTimeout(C),l=0,S=!0,g=0,b=0},i=function(){let f=F();if(h.toggleAttribute("data-motion",f),f)e(),t();else{cancelAnimationFrame(y),r?.(),y=A=v=c=g=b=P=l=w=0,L?.(),L=null;for(let m of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--portrait-shadow-x","--portrait-shadow-y"])h.style.removeProperty(m)}},p=function(){R||!k.matches||(R=!0,i())},u=function(){if(!k.matches||r)return;let f=!1;r=we(h,(m,z,_)=>{f||(f=!0,te()),p(),!(!F()||X.matches||l>0||h.hasAttribute("data-focused"))&&(S=_,g=m,b=z)})},d=h.querySelector(".business-card"),E=d.querySelectorAll(".portrait, .identity, .contact, .experience-row"),s=me(h,d);h.toggleAttribute("data-simple-shadow",!s);let M=se(d);h.dataset.finish="pearl";let x=Math.PI/180,y=0,A=0,v=0,c=0,g=0,b=0,P=0,S=!1,T=110,C=0,$=!1,R=!1,r,l=0,w=0,L=null,F=()=>(X.matches||k.matches&&R)&&$&&!document.hidden,ee=()=>X.matches?420:700;window.addEventListener("pointermove",f=>{if(!F()||f.pointerType==="touch")return;h.removeAttribute("data-focused");let m=h.getBoundingClientRect(),z=f.clientX>=m.left&&f.clientX<=m.right&&f.clientY>=m.top&&f.clientY<=m.bottom?1:.3;g=Math.max(-1,Math.min(1,(f.clientX-m.left)/m.width*2-1))*z,b=Math.max(-1,Math.min(1,(f.clientY-m.top)/m.height*2-1))*z,l=0,S=!1,clearTimeout(C),C=setTimeout(o,be)}),document.documentElement.addEventListener("pointerleave",o),window.addEventListener("pointercancel",o),h.addEventListener("focusin",f=>{let m=f.target.matches(":focus-visible");h.toggleAttribute("data-focused",m),m&&o()}),h.addEventListener("focusout",f=>{h.contains(f.relatedTarget)||h.removeAttribute("data-focused")}),window.addEventListener("blur",o),window.addEventListener("resize",o),document.addEventListener("visibilitychange",i),X.addEventListener("change",i),k.addEventListener("change",i);let te=de(h,{canPlay:()=>X.matches||k.matches,showOff(){p(),l=I},flip(f){p(),!(w>0||!F())&&(o(),w=Z,L=f)}});u(),k.addEventListener("change",u),new ResizeObserver(e).observe(d),document.fonts.ready.then(e),new IntersectionObserver(([f])=>{$=f.isIntersecting,i()}).observe(h)}})();
})();
