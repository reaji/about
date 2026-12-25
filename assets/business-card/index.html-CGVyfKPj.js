(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(let i of t)if(i.type==="childList")for(let o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(t){let i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(t){if(t.ep)return;t.ep=!0;let i=a(t);fetch(t.href,i)}})();var de=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(e=>{let a=e.textContent,n=document.createElement("span");n.className="id-mail";let t=document.createElement("span");t.className="id-words",t.textContent=a,n.append(t),e.replaceChildren(n);let i=document.createElement("span");i.className="sr-only",i.setAttribute("role","status"),e.after(i);let o=(s,b)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(r=>r.remove()),t.getAnimations().forEach(r=>r.cancel()),de.matches){s();return}let y=t.cloneNode(!0);y.classList.add("id-ghost"),y.setAttribute("aria-hidden","true");let M=t.offsetWidth;s();let E=t.offsetWidth,w=document.createElement("span");w.className="id-bar",n.append(y,w);let v=Math.max(M,E),d=(r,h)=>({clipPath:`inset(-3px ${r-h}px -3px 0)`}),g=(r,h)=>({clipPath:`inset(-3px ${r-v}px -3px ${h}px)`}),P={duration:b?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[C,A]=b?[0,v]:[v,0],[L,_]=b?[d,g]:[g,d],T=t.animate([L(E,C),L(E,A)],P);T.finished.then(()=>T.cancel(),()=>{}),y.animate([_(M,C),_(M,A)],P).finished.then(()=>y.remove(),()=>{}),w.animate({transform:[`translateX(${C}px)`,`translateX(${A}px)`]},P).finished.then(()=>w.remove(),()=>{}),w.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:P.duration,fill:"both"})},m=()=>{let s=window.innerWidth<421&&e.closest(".id, .business-card");t.innerHTML=`${s?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,e.classList.add("is-copied")},u=()=>{t.textContent=a,e.classList.remove("is-copied")},x=!1,p;e.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(a)}catch{window.location.href=e.href;return}clearTimeout(p),p=setTimeout(()=>{x=!1,i.textContent="",o(u,!1)},1700),!x&&(x=!0,i.textContent="Email address saved to clipboard",o(m,!0))}})});var fe={pearl:1,foil:2,secret:3,stardust:4},he=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,ue=`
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
`;function ie(e){let a=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,he],[e.FRAGMENT_SHADER,ue]]){let o=e.createShader(t);e.shaderSource(o,i),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(t=>[t,e.getUniformLocation(a,t)]))}function me(e){let a=document.createElement("canvas");a.className="card-finish",a.setAttribute("aria-hidden","true");let n=a.getContext("webgl",{antialias:!1,depth:!1}),t=n&&ie(n);if(!t)return null;let i;function o(){let u=i&&fe[i.name];!t||!u||(n.uniform1f(t.mode,u),n.uniform2f(t.tilt,i.x,i.y),n.drawArrays(n.TRIANGLES,0,3))}function m(){if(!t)return;let u=Math.min(window.devicePixelRatio,2);a.width=Math.round(e.clientWidth*u),a.height=Math.round(e.clientHeight*u),n.viewport(0,0,a.width,a.height),n.uniform2f(t.size,e.clientWidth,e.clientHeight),n.uniform1f(t.density,u),n.uniform1f(t.headerWidth,e.querySelector(".profile").offsetWidth),o()}return a.addEventListener("webglcontextlost",u=>{u.preventDefault(),t=null}),a.addEventListener("webglcontextrestored",()=>{t=ie(n),m()}),e.prepend(a),new ResizeObserver(m).observe(e),(u,x,p)=>{i={name:u,x,y:p},o()}}var I=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],pe=1600,ve=1500;function ae(e,a,n){let t=[],i=0;return o=>{o<i||(t=[...t.filter(m=>o-m<a),o],!(t.length<e)&&(t=[],i=o+ve,n()))}}function ge(e,a){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let t=I.map(({name:r})=>{let h=document.createElement("span");return h.className="finish-swatch",h.dataset.swatch=r,h}),i=document.createElement("span");i.className="finish-title",n.append(...t,i);let o=document.createElement("div");o.className="finish-label",o.setAttribute("role","status"),document.body.append(n,o);let m=0,u=()=>I.findIndex(({name:r})=>r===e.dataset.finish);function x(r){let{name:h,label:S}=I[r];e.dataset.finish=h,i.textContent=S,o.textContent=S,t.forEach((F,$)=>F.toggleAttribute("data-selected",$===r))}let p=(r=1)=>(u()+r+I.length)%I.length;function s(){o.setAttribute("data-open",""),clearTimeout(m),m=setTimeout(()=>o.removeAttribute("data-open"),pe)}function b(r){x(r),s(),a.showOff()}let y=!1,M=0,E=0;function w(){clearTimeout(E),!n.hasAttribute("data-open")&&(x(u()),o.removeAttribute("data-open"),n.setAttribute("data-open",""))}function v(){y=!1,clearTimeout(E),n.removeAttribute("data-open")}let d="",g=0;window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat||!a.canPlay())return;let h=r.key.toLowerCase();if(h==="z")y=!0,M=u(),E=setTimeout(w,160);else if(y&&h==="x")w(),x(p(r.shiftKey?-1:1)),a.showOff();else if(y&&h==="escape")x(M),v();else if(/^[a-z]$/.test(h)){d=(r.timeStamp-g<1500?d:"")+h,g=r.timeStamp;let S=I.findIndex(({words:F})=>F.some($=>d.endsWith($)));if(S<0)return;d="",b(S)}}),window.addEventListener("keyup",r=>{r.key.toLowerCase()==="z"&&v()}),window.addEventListener("blur",v);let P=()=>{a.canPlay()&&!y&&b(p())},C=ae(5,1e3,P),A=0,L=0;e.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let h=r.clientX-L;Math.sign(h)===A?L=r.clientX:Math.abs(h)>70&&(A=Math.sign(h),L=r.clientX,C(r.timeStamp))});function _(r){if(r.target.closest("a")||!a.canPlay())return;let h=p();a.flip(()=>{x(h),s()})}e.addEventListener("mousedown",r=>{r.detail>1&&!r.target.closest("a")&&a.canPlay()&&r.preventDefault()}),e.addEventListener("dblclick",_);let T=null;return e.addEventListener("pointerup",r=>{if(r.pointerType!=="touch")return;let{timeStamp:h,clientX:S,clientY:F}=r,$=T&&h-T.time<320&&Math.hypot(S-T.x,F-T.y)<30;T=$?null:{time:h,x:S,y:F},$&&_(r)}),function(){let r=ae(4,1e3,P),h=0;window.addEventListener("devicemotion",({acceleration:S,timeStamp:F})=>{!S||S.x===null||Math.hypot(S.x,S.y,S.z)<15||F-h<90||(h=F,r(F))})}}var G=300,xe=1400,ye=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,we=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${xe}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function re(e){let a=e.createProgram();for(let[t,i]of[[e.VERTEX_SHADER,ye],[e.FRAGMENT_SHADER,we]]){let o=e.createShader(t);e.shaderSource(o,i),e.compileShader(o),e.attachShader(a,o)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))return null;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let n=e.getAttribLocation(a,"position");return e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(t=>[t,e.getUniformLocation(a,t)]))}function be(e,a){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let t=n.getContext("webgl",{antialias:!1,depth:!1}),i=t&&re(t);if(!i)return null;let o,m;function u(){if(!i||!o||!m)return;let{tiltX:s,tiltY:b,x:y,y:M,height:E}=m,[w,v,d,g]=[Math.sin(s),Math.cos(s),Math.sin(b),Math.cos(b)],P=[g,d*w,-d*v],C=[0,v,w],A=Math.abs(P[2])*o.halfWidth+Math.abs(C[2])*o.halfHeight;t.uniform2f(i.origin,o.originX,o.originY),t.uniform2f(i.halfSize,o.halfWidth,o.halfHeight),t.uniform3f(i.center,y,M,0),t.uniform3fv(i.axisX,P),t.uniform3fv(i.axisY,C),t.uniform1f(i.ground,E+A),t.uniform1f(i.radius,o.radius),t.uniform1f(i.canvasHeight,n.height),t.drawArrays(t.TRIANGLES,0,3)}function x(){let s=e.getBoundingClientRect(),b=document.body.getBoundingClientRect(),y=Math.floor(Math.min(G,s.left-b.left)),M=Math.floor(Math.min(G,s.top-b.top)),E=Math.floor(Math.min(G,b.right-s.right)),w=Math.floor(Math.min(G,b.bottom-s.bottom));n.width=Math.round(s.width+y+E),n.height=Math.round(s.height+M+w),n.style.cssText=`left: ${-y}px; top: ${-M}px; width: ${n.width}px; height: ${n.height}px`,t.viewport(0,0,n.width,n.height),o={originX:y+s.width/2,originY:M+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,radius:parseFloat(getComputedStyle(a).borderTopLeftRadius)},u()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),i=null}),n.addEventListener("webglcontextrestored",()=>{i=re(t),x()}),e.prepend(n);let p=new ResizeObserver(x);return p.observe(e),p.observe(document.body),s=>{m=s,u()}}var V=18,Me=1e4,Ae=2,Ee=800,K=180/Math.PI,Pe=(e,a)=>Math.max(-a,Math.min(a,e));function Le({beta:e,gamma:a}){var n;let t=e/K,i=a/K,o=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/K,m=-Math.cos(t)*Math.sin(i),u=Math.sin(t),x=Math.cos(t)*Math.cos(i),p=m*Math.cos(o)-u*Math.sin(o),s=m*Math.sin(o)+u*Math.cos(o);return{side:Math.atan2(-p,Math.hypot(x,.4))*K,front:Math.atan2(s,x)*K,frontTrust:Math.min(1,Math.hypot(s,x)*2)}}function Te(e,a){let n=window.DeviceOrientationEvent,t=null,i=0,o=null,m=!1,u=0,x=(v,d)=>(d-v+540)%360-180;function p(){t=o=null,m=!1,clearTimeout(u)}function s(){m=!0,a(0,0,!0)}function b(v){if(v.beta===null||v.gamma===null)return;let{side:d,front:g,frontTrust:P}=Le(v);if((!o||Math.hypot(d-o.side,x(o.front,g)*P)>Ae)&&(o={side:d,front:g},m&&(t=null),m=!1,clearTimeout(u),u=setTimeout(s,Ee)),m)return;t??(t={side:d,front:g});let C=1-Math.exp(-Math.min(100,Math.max(0,v.timeStamp-i))/Me);i=v.timeStamp;let A=T=>Pe(T*(1-C),V),L=A(d-t.side),_=A(x(t.front,g));t={side:d-L,front:g-_},a(L/V,_/V*P,!1)}let y=()=>window.addEventListener("deviceorientation",b),M=!1;async function E(){if(!M){M=!0;try{let v=await n.requestPermission();document.removeEventListener("touchend",w),v==="granted"&&y()}catch{}M=!1}}function w(v){v.target.closest("a, button")||E()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",w),E()):n&&y(),window.addEventListener("orientationchange",p),p}var Se=500,j=450,se=950,J=2800,c=document.querySelector(".card-stage"),Y=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),D=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(c){let e=function(){for(let f of s){let l=0,R=0;for(let z=f;z&&z!==p&&p.contains(z);z=z.offsetParent)l+=z.offsetLeft,R+=z.offsetTop;f.style.setProperty("--center-x",`${p.clientWidth/2-l}px`),f.style.setProperty("--center-y",`${p.clientHeight/2-R}px`)}},a=function(f,l,R,z){let O=f-l,q=R+O/j,B=Math.exp(-z/j);return[l+(O+q*z)*B,(R-q*z/j)*B]},n=function(f){if(X<=0)return 0;X-=f;let l=1-Math.max(0,X)/se,R=l<.5?4*l**3:1-(2-2*l)**3/2;return R<.5?R*180:(k?.(),k=null,X<=0&&(N=J),R*180-180)},t=function(f){let l=v?Math.max(1,Math.min(f-v,64)):16;if(v=f,N>0){N-=l;let W=1-Math.max(0,N)/J,U=Math.sin(W*Math.PI)*.9;A=-Math.cos(W*Math.PI*3)*U,L=-Math.sin(W*Math.PI*3)*U,T=!1,N<=0&&o()}if(r+=((T?420:110)-r)*(1-Math.exp(-l/180)),T)[d,P]=a(d,A,P,l),[g,C]=a(g,L,C,l);else{let W=1-Math.exp(-l/r),U=(A-d)*W,oe=(L-g)*W;d+=U,g+=oe,P=U/l,C=oe/l}c.hasAttribute("data-focused")||(_+=l/7e3*Math.PI*2);let R=Math.sin(_),z=-g*(Y.matches?4:5),O=n(l),q=Math.sin(O*E),B=d*(Y.matches?6:9)+O,Q=d*4,Z=g*3-R*4;c.style.setProperty("--tilt-x",`${z}deg`),c.style.setProperty("--tilt-y",`${B}deg`),c.style.setProperty("--follow-x",`${Q}px`),c.style.setProperty("--follow-y",`${Z}px`),c.style.setProperty("--push",`${-Math.abs(q)*p.offsetWidth*.4}px`),c.style.setProperty("--tuck",`${1-Math.abs(q)}`),c.style.setProperty("--light-x",`${50+d*40}%`),c.style.setProperty("--light-y",`${50+g*40}%`);let ee=Math.hypot(d,g),te=1-Math.exp(-ee*4),ne=te/Math.max(ee,.001);c.style.setProperty("--foil",te),c.style.setProperty("--foil-x",d*ne),c.style.setProperty("--foil-y",g*ne),c.style.setProperty("--portrait-shadow-x",`${d*7}px`),c.style.setProperty("--portrait-shadow-y",`${8+g*5}px`);let ce=(36+R*5)*(1-.75*Math.min(1,Math.hypot(d,g)));b?.({tiltX:z*E,tiltY:B*E,x:Q,y:Z,height:ce}),y?.(c.dataset.finish,Math.max(-1,Math.min(1,d+q)),g),w=requestAnimationFrame(t)},i=function(){!w&&H()&&(w=requestAnimationFrame(t))},o=function(){clearTimeout(h),N=0,T=!0,A=0,L=0},m=function(){let f=H();if(c.toggleAttribute("data-motion",f),f)e(),i();else{cancelAnimationFrame(w),$?.(),w=v=d=g=P=C=A=L=_=N=X=0,k?.(),k=null;for(let l of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])c.style.removeProperty(l)}},u=function(){F||!D.matches||(F=!0,m())},x=function(){if(!D.matches||$)return;let f=!1;$=Te(c,(l,R,z)=>{f||(f=!0,le()),u(),!(!H()||Y.matches||N>0||c.hasAttribute("data-focused"))&&(T=z,A=l,L=R)})},p=c.querySelector(".business-card"),s=p.querySelectorAll(".portrait, .identity, .contact, .experience-row"),b=be(c,p);c.toggleAttribute("data-simple-shadow",!b);let y=me(p);c.dataset.finish="pearl";let M=p.querySelector("h1");M.dataset.foil=M.textContent;let E=Math.PI/180,w=0,v=0,d=0,g=0,P=0,C=0,A=0,L=0,_=0,T=!1,r=110,h=0,S=!1,F=!1,$,N=0,X=0,k=null,H=()=>(Y.matches||D.matches&&F)&&S&&!document.hidden;window.addEventListener("pointermove",f=>{if(!H()||f.pointerType==="touch")return;c.removeAttribute("data-focused");let l=c.getBoundingClientRect(),R=f.clientX>=l.left&&f.clientX<=l.right&&f.clientY>=l.top&&f.clientY<=l.bottom?1:.3;A=Math.max(-1,Math.min(1,(f.clientX-l.left)/l.width*2-1))*R,L=Math.max(-1,Math.min(1,(f.clientY-l.top)/l.height*2-1))*R,N=0,T=!1,clearTimeout(h),h=setTimeout(o,Se)}),document.documentElement.addEventListener("pointerleave",o),window.addEventListener("pointercancel",o),c.addEventListener("focusin",f=>{let l=f.target.matches(":focus-visible");c.toggleAttribute("data-focused",l),l&&o()}),c.addEventListener("focusout",f=>{c.contains(f.relatedTarget)||c.removeAttribute("data-focused")}),window.addEventListener("blur",o),window.addEventListener("resize",o),document.addEventListener("visibilitychange",m),Y.addEventListener("change",m),D.addEventListener("change",m);let le=ge(c,{canPlay:()=>Y.matches||D.matches,showOff(){u(),N=J},flip(f){u(),!(X>0||!H())&&(o(),X=se,k=f)}});x(),D.addEventListener("change",x),new ResizeObserver(e).observe(p),document.fonts.ready.then(e),new IntersectionObserver(([f])=>{S=f.isIntersecting,m()}).observe(c)}})();
})();
