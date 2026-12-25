(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(let e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(let o of e)if(o.type==="childList")for(let r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(e){let o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(e){if(e.ep)return;e.ep=!0;let o=a(e);fetch(e.href,o)}})();var yt=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(t=>{let a=t.textContent,n=document.createElement("span");n.className="id-mail";let e=document.createElement("span");e.className="id-words",e.textContent=a,n.append(e),t.replaceChildren(n);let o=document.createElement("span");o.className="sr-only",o.setAttribute("role","status"),t.after(o);let r=(l,m)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(i=>i.remove()),e.getAnimations().forEach(i=>i.cancel()),yt.matches){l();return}let w=e.cloneNode(!0);w.classList.add("id-ghost"),w.setAttribute("aria-hidden","true");let E=e.offsetWidth;l();let R=e.offsetWidth,z=document.createElement("span");z.className="id-bar",n.append(w,z);let g=Math.max(E,R),x=(i,d)=>({clipPath:`inset(-3px ${i-d}px -3px 0)`}),S=(i,d)=>({clipPath:`inset(-3px ${i-g}px -3px ${d}px)`}),p={duration:m?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[b,F]=m?[0,g]:[g,0],[X,T]=m?[x,S]:[S,x],A=e.animate([X(R,b),X(R,F)],p);A.finished.then(()=>A.cancel(),()=>{}),w.animate([T(E,b),T(E,F)],p).finished.then(()=>w.remove(),()=>{}),z.animate({transform:[`translateX(${b}px)`,`translateX(${F}px)`]},p).finished.then(()=>z.remove(),()=>{}),z.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:p.duration,fill:"both"})},u=()=>{let l=window.innerWidth<421&&t.closest(".id, .business-card");e.innerHTML=`${l?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,t.classList.add("is-copied")},h=()=>{e.textContent=a,t.classList.remove("is-copied")},y=!1,P;t.addEventListener("click",async l=>{if(!(l.metaKey||l.ctrlKey||l.shiftKey)){l.preventDefault();try{await navigator.clipboard.writeText(a)}catch{window.location.href=t.href;return}clearTimeout(P),P=setTimeout(()=>{y=!1,o.textContent="",r(h,!1)},1700),!y&&(y=!0,o.textContent="Email address saved to clipboard",r(u,!0))}})});var xt={pearl:1,foil:2,secret:3,stardust:4},wt=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,bt=`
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
`;function ht(t){let a=t.createProgram();for(let[e,o]of[[t.VERTEX_SHADER,wt],[t.FRAGMENT_SHADER,bt]]){let r=t.createShader(e);t.shaderSource(r,o),t.compileShader(r),t.attachShader(a,r)}if(t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(a,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(e=>[e,t.getUniformLocation(a,e)]))}function Mt(t){let a=document.createElement("canvas");a.className="card-finish",a.setAttribute("aria-hidden","true");let n=a.getContext("webgl",{antialias:!1,depth:!1}),e=n&&ht(n);if(!e)return null;let o;function r(){let h=o&&xt[o.name];!e||!h||(n.uniform1f(e.mode,h),n.uniform2f(e.tilt,o.x,o.y),n.drawArrays(n.TRIANGLES,0,3))}function u(){if(!e)return;let h=Math.min(window.devicePixelRatio,2);a.width=Math.round(t.clientWidth*h),a.height=Math.round(t.clientHeight*h),n.viewport(0,0,a.width,a.height),n.uniform2f(e.size,t.clientWidth,t.clientHeight),n.uniform1f(e.density,h),n.uniform1f(e.headerWidth,t.querySelector(".profile").offsetWidth),r()}return a.addEventListener("webglcontextlost",h=>{h.preventDefault(),e=null}),a.addEventListener("webglcontextrestored",()=>{e=ht(n),u()}),t.prepend(a),new ResizeObserver(u).observe(t),(h,y,P)=>{o={name:h,x:y,y:P},r()}}var U=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],At=1600,Et=1500;function ut(t,a,n){let e=[],o=0;return r=>{r<o||(e=[...e.filter(u=>r-u<a),r],!(e.length<t)&&(e=[],o=r+Et,n()))}}function Lt(t,a){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let e=U.map(({name:i})=>{let d=document.createElement("span");return d.className="finish-swatch",d.dataset.swatch=i,d}),o=document.createElement("span");o.className="finish-title",n.append(...e,o);let r=document.createElement("div");r.className="finish-label",r.setAttribute("role","status"),document.body.append(n,r);let u=0,h=()=>U.findIndex(({name:i})=>i===t.dataset.finish);function y(i){let{name:d,label:L}=U[i];t.dataset.finish=d,o.textContent=L,r.textContent=L,e.forEach((C,Y)=>C.toggleAttribute("data-selected",Y===i))}let P=(i=1)=>(h()+i+U.length)%U.length;function l(){r.setAttribute("data-open",""),clearTimeout(u),u=setTimeout(()=>r.removeAttribute("data-open"),At)}function m(i){y(i),l(),a.showOff()}let w=!1,E=0,R=0;function z(){clearTimeout(R),!n.hasAttribute("data-open")&&(y(h()),r.removeAttribute("data-open"),n.setAttribute("data-open",""))}function g(){w=!1,clearTimeout(R),n.removeAttribute("data-open")}let x="",S=0;window.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||i.repeat||!a.canPlay())return;let d=i.key.toLowerCase();if(d==="z")w=!0,E=h(),R=setTimeout(z,160);else if(w&&d==="x")z(),y(P(i.shiftKey?-1:1)),a.showOff();else if(w&&d==="escape")y(E),g();else if(/^[a-z]$/.test(d)){x=(i.timeStamp-S<1500?x:"")+d,S=i.timeStamp;let L=U.findIndex(({words:C})=>C.some(Y=>x.endsWith(Y)));if(L<0)return;x="",m(L)}}),window.addEventListener("keyup",i=>{i.key.toLowerCase()==="z"&&g()}),window.addEventListener("blur",g);let p=()=>{a.canPlay()&&!w&&m(P())},b=ut(5,1e3,p),F=0,X=0;t.addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;let d=i.clientX-X;Math.sign(d)===F?X=i.clientX:Math.abs(d)>70&&(F=Math.sign(d),X=i.clientX,b(i.timeStamp))});function T(i){if(i.target.closest("a")||!a.canPlay())return;let d=P();a.flip(()=>{y(d),l()})}t.addEventListener("mousedown",i=>{i.detail>1&&!i.target.closest("a")&&a.canPlay()&&i.preventDefault()}),t.addEventListener("dblclick",T);let A=null;return t.addEventListener("pointerup",i=>{if(i.pointerType!=="touch")return;let{timeStamp:d,clientX:L,clientY:C}=i,Y=A&&d-A.time<320&&Math.hypot(L-A.x,C-A.y)<30;A=Y?null:{time:d,x:L,y:C},Y&&T(i)}),function(){let i=ut(4,1e3,p),d=0;window.addEventListener("devicemotion",({acceleration:L,timeStamp:C})=>{!L||L.x===null||Math.hypot(L.x,L.y,L.z)<15||C-d<90||(d=C,i(C))})}}var tt=300,Pt=1400,St=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Tt=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${Pt}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function mt(t){let a=t.createProgram();for(let[e,o]of[[t.VERTEX_SHADER,St],[t.FRAGMENT_SHADER,Tt]]){let r=t.createShader(e);t.shaderSource(r,o),t.compileShader(r),t.attachShader(a,r)}if(t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(a,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(e=>[e,t.getUniformLocation(a,e)]))}function zt(t,a){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let e=n.getContext("webgl",{antialias:!1,depth:!1}),o=e&&mt(e);if(!o)return null;let r,u;function h(){if(!o||!r||!u)return;let{tiltX:l,tiltY:m,roll:w,x:E,y:R,z,height:g}=u,[x,S,p,b]=[Math.sin(l),Math.cos(l),Math.sin(m),Math.cos(m)],[F,X]=[Math.sin(w),Math.cos(w)],T=[b,p*x,-p*S],A=[0,S,x],i=T.map((C,Y)=>C*X+A[Y]*F),d=A.map((C,Y)=>C*X-T[Y]*F),L=Math.abs(i[2])*r.halfWidth+Math.abs(d[2])*r.halfHeight;e.uniform2f(o.origin,r.originX,r.originY),e.uniform2f(o.halfSize,r.halfWidth,r.halfHeight),e.uniform3f(o.center,E,R,z),e.uniform3fv(o.axisX,i),e.uniform3fv(o.axisY,d),e.uniform1f(o.ground,g+L),e.uniform1f(o.radius,r.radius),e.uniform1f(o.canvasHeight,n.height),e.drawArrays(e.TRIANGLES,0,3)}function y(){let l=t.getBoundingClientRect(),m=document.body.getBoundingClientRect(),w=Math.floor(Math.min(tt,l.left-m.left)),E=Math.floor(Math.min(tt,l.top-m.top)),R=Math.floor(Math.min(tt,m.right-l.right)),z=Math.floor(Math.min(tt,m.bottom-l.bottom));n.width=Math.round(l.width+w+R),n.height=Math.round(l.height+E+z),n.style.cssText=`left: ${-w}px; top: ${-E}px; width: ${n.width}px; height: ${n.height}px`,e.viewport(0,0,n.width,n.height),r={originX:w+l.width/2,originY:E+l.height/2,halfWidth:l.width/2,halfHeight:l.height/2,radius:parseFloat(getComputedStyle(a).borderTopLeftRadius)},h()}n.addEventListener("webglcontextlost",l=>{l.preventDefault(),o=null}),n.addEventListener("webglcontextrestored",()=>{o=mt(e),y()}),t.prepend(n);let P=new ResizeObserver(y);return P.observe(t),P.observe(document.body),l=>{u=l,h()}}var ot=18,Ct=1e4,Rt=2,Ft=800,J=180/Math.PI,Xt=(t,a)=>Math.max(-a,Math.min(a,t));function Yt({beta:t,gamma:a}){var n;let e=t/J,o=a/J,r=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/J,u=-Math.cos(e)*Math.sin(o),h=Math.sin(e),y=Math.cos(e)*Math.cos(o),P=u*Math.cos(r)-h*Math.sin(r),l=u*Math.sin(r)+h*Math.cos(r);return{side:Math.atan2(-P,Math.hypot(y,.4))*J,front:Math.atan2(l,y)*J,frontTrust:Math.min(1,Math.hypot(l,y)*2)}}function $t(t,a){let n=window.DeviceOrientationEvent,e=null,o=0,r=null,u=!1,h=0,y=(g,x)=>(x-g+540)%360-180;function P(){e=r=null,u=!1,clearTimeout(h)}function l(){u=!0,a(0,0,!0)}function m(g){if(g.beta===null||g.gamma===null)return;let{side:x,front:S,frontTrust:p}=Yt(g);if((!r||Math.hypot(x-r.side,y(r.front,S)*p)>Rt)&&(r={side:x,front:S},u&&(e=null),u=!1,clearTimeout(h),h=setTimeout(l,Ft)),u)return;e??(e={side:x,front:S});let b=1-Math.exp(-Math.min(100,Math.max(0,g.timeStamp-o))/Ct);o=g.timeStamp;let F=A=>Xt(A*(1-b),ot),X=F(x-e.side),T=F(y(e.front,S));e={side:x-X,front:S-T},a(X/ot,T/ot*p,!1)}let w=()=>window.addEventListener("deviceorientation",m),E=!1;async function R(){if(!E){E=!0;try{let g=await n.requestPermission();document.removeEventListener("touchend",z),g==="granted"&&w()}catch{}E=!1}}function z(g){g.target.closest("a, button")||R()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",z),R()):n&&w(),window.addEventListener("orientationchange",P),P}var _t=500,it=450,pt=950,at=2800,et=1900,Nt=1500,c=document.querySelector(".card-stage"),H=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),D=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(c){let t=function(){for(let f of w){let s=0,M=0;for(let v=f;v&&v!==m&&m.contains(v);v=v.offsetParent)s+=v.offsetLeft,M+=v.offsetTop;f.style.setProperty("--center-x",`${m.clientWidth/2-s}px`),f.style.setProperty("--center-y",`${m.clientHeight/2-M}px`)}},a=function(f,s,M,v){let k=f-s,q=M+k/it,_=Math.exp(-v/it);return[s+(k+q*v)*_,(M-q*v/it)*_]},n=function(f){if(I<=0)return 0;I-=f;let s=1-Math.max(0,I)/pt,M=s<.5?4*s**3:1-(2-2*s)**3/2;return M<.5?M*180:(O?.(),O=null,I<=0&&($=at),M*180-180)},e=function(f){if(B<=0)return{y:0,z:0,tiltX:0,tiltY:0,roll:0,lift:1,lightX:0,lightY:0};B-=f;let s=et-Math.max(0,B),M=(N,Z)=>1-Math.max(0,Math.min(1,(s-N)/(Z-N))),v=N=>N*N*(3-2*N),k=M(0,1150)**3,q=m.offsetWidth<600?.55:1,_=M(0,1500)**2.5*q,V=M(0,et);return{y:-rt*k,z:110*q**2*v(M(750,1500)),tiltX:-16*_,tiltY:12*_,roll:-10*_,lift:1-v(M(1200,et)),lightX:Math.sin(V*Math.PI*1.5),lightY:-.6*V**2}},o=function(f){let s=S?Math.max(1,Math.min(f-S,64)):16;if(S=f,$>0){$-=s;let W=1-Math.max(0,$)/at,j=Math.sin(W*Math.PI)*.9;T=-Math.cos(W*Math.PI*3)*j,A=-Math.sin(W*Math.PI*3)*j,d=!1,$<=0&&u()}if(L+=((d?420:110)-L)*(1-Math.exp(-s/180)),d)[p,F]=a(p,T,F,s),[b,X]=a(b,A,X,s);else{let W=1-Math.exp(-s/L),j=(T-p)*W,ft=(A-b)*W;p+=j,b+=ft,F=j/s,X=ft/s}c.hasAttribute("data-focused")||(i+=s/7e3*Math.PI*2);let M=Math.sin(i),v=e(s),k=-b*(H.matches?4:5)+v.tiltX,q=n(s),_=Math.sin(q*g),V=p*(H.matches?6:9)+q+v.tiltY,N=p*4,Z=b*3-M*4+v.y;c.style.setProperty("--tilt-x",`${k}deg`),c.style.setProperty("--tilt-y",`${V}deg`),c.style.setProperty("--roll",`${v.roll}deg`),c.style.setProperty("--follow-x",`${N}px`),c.style.setProperty("--follow-y",`${Z}px`),c.style.setProperty("--push",`${v.z-Math.abs(_)*m.offsetWidth*.4}px`),c.style.setProperty("--tuck",`${v.lift*(1-Math.abs(_))}`),c.style.setProperty("--light-x",`${50+p*40}%`),c.style.setProperty("--light-y",`${50+b*40}%`);let lt=Math.hypot(p,b),st=1-Math.exp(-lt*4),ct=st/Math.max(lt,.001);c.style.setProperty("--foil",st),c.style.setProperty("--foil-x",p*ct),c.style.setProperty("--foil-y",b*ct),c.style.setProperty("--portrait-shadow-x",`${p*7}px`),c.style.setProperty("--portrait-shadow-y",`${8+b*5}px`);let gt=(36+M*5)*(1-.75*Math.min(1,Math.hypot(p,b)));E?.({tiltX:k*g,tiltY:V*g,roll:v.roll*g,x:N,y:Z,z:v.z,height:gt});let dt=W=>Math.max(-1,Math.min(1,W));R?.(c.dataset.finish,dt(p+_+v.lightX),dt(b+v.lightY)),x=requestAnimationFrame(o)},r=function(){!x&&G()&&(x=requestAnimationFrame(o))},u=function(){clearTimeout(C),$=0,d=!0,T=0,A=0},h=function(){let f=G();if(c.toggleAttribute("data-motion",f),f)t(),r();else{cancelAnimationFrame(x),Q?.(),x=S=p=b=F=X=T=A=i=$=I=B=0,O?.(),O=null;for(let s of["--tilt-x","--tilt-y","--roll","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])c.style.removeProperty(s)}},y=function(){K||!D.matches||(K=!0,h())},P=function(){if(!D.matches||Q)return;let f=!1;Q=$t(c,(s,M,v)=>{f||(f=!0,vt()),y(),!(!G()||H.matches||$>0||c.hasAttribute("data-focused"))&&(d=v,T=s,A=M)})},l=function(){!nt()||document.hidden||(document.removeEventListener("visibilitychange",l),c.dataset.arrival="done",K||(K=D.matches),h(),!(!H.matches&&!D.matches)&&(rt=Math.max(0,c.getBoundingClientRect().bottom)+80,B=et))},m=c.querySelector(".business-card"),w=m.querySelectorAll(".portrait, .identity, .contact, .experience-row"),E=zt(c,m);c.toggleAttribute("data-simple-shadow",!E);let R=Mt(m);c.dataset.finish="pearl";let z=m.querySelector("h1");z.dataset.foil=z.textContent;let g=Math.PI/180,x=0,S=0,p=0,b=0,F=0,X=0,T=0,A=0,i=0,d=!1,L=110,C=0,Y=!1,K=!1,Q,$=0,I=0,O=null,B=0,rt=0,nt=()=>c.dataset.arrival==="waiting",G=()=>!nt()&&(H.matches||D.matches&&K)&&Y&&!document.hidden;window.addEventListener("pointermove",f=>{if(!G()||f.pointerType==="touch")return;c.removeAttribute("data-focused");let s=c.getBoundingClientRect(),M=f.clientX>=s.left&&f.clientX<=s.right&&f.clientY>=s.top&&f.clientY<=s.bottom?1:.3;T=Math.max(-1,Math.min(1,(f.clientX-s.left)/s.width*2-1))*M,A=Math.max(-1,Math.min(1,(f.clientY-s.top)/s.height*2-1))*M,$=0,d=!1,clearTimeout(C),C=setTimeout(u,_t)}),document.documentElement.addEventListener("pointerleave",u),window.addEventListener("pointercancel",u),c.addEventListener("focusin",f=>{let s=f.target.matches(":focus-visible");c.toggleAttribute("data-focused",s),s&&u()}),c.addEventListener("focusout",f=>{c.contains(f.relatedTarget)||c.removeAttribute("data-focused")}),window.addEventListener("blur",u),window.addEventListener("resize",u),document.addEventListener("visibilitychange",h),H.addEventListener("change",h),D.addEventListener("change",h);let vt=Lt(c,{canPlay:()=>(H.matches||D.matches)&&!nt()&&B<=0,showOff(){y(),$=at},flip(f){y(),!(I>0||!G())&&(u(),I=pt,O=f)}});P(),D.addEventListener("change",P),new ResizeObserver(t).observe(m),document.fonts.ready.then(t),new IntersectionObserver(([f])=>{Y=f.isIntersecting,h()}).observe(c),c.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,m.querySelector(".portrait").decode()]),new Promise(f=>{setTimeout(f,Nt)})]).then(()=>{document.addEventListener("visibilitychange",l),l()})}})();
})();
