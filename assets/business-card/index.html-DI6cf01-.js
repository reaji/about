(() => { const scriptAddress = document.currentScript.src;
(()=>{(function(){let t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(let e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(let o of e)if(o.type==="childList")for(let r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(e){let o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(e){if(e.ep)return;e.ep=!0;let o=n(e);fetch(e.href,o)}})();var B=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(t=>{let n=t.textContent,i=document.createElement("span");i.className="id-mail";let e=document.createElement("span");e.className="id-words",e.textContent=n,i.append(e),t.replaceChildren(i);let o=document.createElement("span");o.className="sr-only",o.setAttribute("role","status"),t.after(o);let r=(a,l)=>{if(i.querySelectorAll(".id-ghost, .id-bar").forEach(s=>s.remove()),e.getAnimations().forEach(s=>s.cancel()),B.matches){a();return}let m=e.cloneNode(!0);m.classList.add("id-ghost"),m.setAttribute("aria-hidden","true");let h=e.offsetWidth;a();let v=e.offsetWidth,g=document.createElement("span");g.className="id-bar",i.append(m,g);let y=Math.max(h,v),b=(s,d)=>({clipPath:`inset(-3px ${s-d}px -3px 0)`}),M=(s,d)=>({clipPath:`inset(-3px ${s-y}px -3px ${d}px)`}),w={duration:l?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[A,L]=l?[0,y]:[y,0],[T,P]=l?[b,M]:[M,b],R=e.animate([T(v,A),T(v,L)],w);R.finished.then(()=>R.cancel(),()=>{}),m.animate([P(h,A),P(h,L)],w).finished.then(()=>m.remove(),()=>{}),g.animate({transform:[`translateX(${A}px)`,`translateX(${L}px)`]},w).finished.then(()=>g.remove(),()=>{}),g.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:w.duration,fill:"both"})},u=()=>{let a=window.innerWidth<421&&t.closest(".id, .business-card");e.innerHTML=`${a?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,t.classList.add("is-copied")},f=()=>{e.textContent=n,t.classList.remove("is-copied")},p=!1,x;t.addEventListener("click",async a=>{if(!(a.metaKey||a.ctrlKey||a.shiftKey)){a.preventDefault();try{await navigator.clipboard.writeText(n)}catch{window.location.href=t.href;return}clearTimeout(x),x=setTimeout(()=>{p=!1,o.textContent="",r(f,!1)},1700),!p&&(p=!0,o.textContent="Email address saved to clipboard",r(u,!0))}})});var I={pearl:1,foil:2,secret:3,stardust:4},O=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,k=`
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
`;function D(t){let n=t.createProgram();for(let[e,o]of[[t.VERTEX_SHADER,O],[t.FRAGMENT_SHADER,k]]){let r=t.createShader(e);t.shaderSource(r,o),t.compileShader(r),t.attachShader(n,r)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return null;t.useProgram(n),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let i=t.getAttribLocation(n,"position");return t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(e=>[e,t.getUniformLocation(n,e)]))}function U(t){let n=document.createElement("canvas");n.className="card-finish",n.setAttribute("aria-hidden","true");let i=n.getContext("webgl",{antialias:!1,depth:!1}),e=i&&D(i);if(!e)return null;let o;function r(){let f=o&&I[o.name];!e||!f||(i.uniform1f(e.mode,f),i.uniform2f(e.tilt,o.x,o.y),i.drawArrays(i.TRIANGLES,0,3))}function u(){if(!e)return;let f=Math.min(window.devicePixelRatio,2);n.width=Math.round(t.clientWidth*f),n.height=Math.round(t.clientHeight*f),i.viewport(0,0,n.width,n.height),i.uniform2f(e.size,t.clientWidth,t.clientHeight),i.uniform1f(e.density,f),i.uniform1f(e.headerWidth,t.querySelector(".profile").offsetWidth),r()}return n.addEventListener("webglcontextlost",f=>{f.preventDefault(),e=null}),n.addEventListener("webglcontextrestored",()=>{e=D(i),u()}),t.prepend(n),new ResizeObserver(u).observe(t),(f,p,x)=>{o={name:f,x:p,y:x},r()}}var C=300,K=1400,G=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,V=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${K}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function W(t){let n=t.createProgram();for(let[e,o]of[[t.VERTEX_SHADER,G],[t.FRAGMENT_SHADER,V]]){let r=t.createShader(e);t.shaderSource(r,o),t.compileShader(r),t.attachShader(n,r)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return null;t.useProgram(n),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let i=t.getAttribLocation(n,"position");return t.enableVertexAttribArray(i),t.vertexAttribPointer(i,2,t.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight"].map(e=>[e,t.getUniformLocation(n,e)]))}function j(t,n){let i=document.createElement("canvas");i.className="card-shadow",i.setAttribute("aria-hidden","true");let e=i.getContext("webgl",{antialias:!1,depth:!1}),o=e&&W(e);if(!o)return null;let r,u;function f(){if(!o||!r||!u)return;let{tiltX:a,tiltY:l,x:m,y:h,height:v}=u,[g,y,b,M]=[Math.sin(a),Math.cos(a),Math.sin(l),Math.cos(l)],w=[M,b*g,-b*y],A=[0,y,g],L=Math.abs(w[2])*r.halfWidth+Math.abs(A[2])*r.halfHeight;e.uniform2f(o.origin,r.originX,r.originY),e.uniform2f(o.halfSize,r.halfWidth,r.halfHeight),e.uniform3f(o.center,m,h,0),e.uniform3fv(o.axisX,w),e.uniform3fv(o.axisY,A),e.uniform1f(o.ground,v+L),e.uniform1f(o.radius,r.radius),e.uniform1f(o.canvasHeight,i.height),e.drawArrays(e.TRIANGLES,0,3)}function p(){let a=t.getBoundingClientRect(),l=document.body.getBoundingClientRect(),m=Math.floor(Math.min(C,a.left-l.left)),h=Math.floor(Math.min(C,a.top-l.top)),v=Math.floor(Math.min(C,l.right-a.right)),g=Math.floor(Math.min(C,l.bottom-a.bottom));i.width=Math.round(a.width+m+v),i.height=Math.round(a.height+h+g),i.style.cssText=`left: ${-m}px; top: ${-h}px; width: ${i.width}px; height: ${i.height}px`,e.viewport(0,0,i.width,i.height),r={originX:m+a.width/2,originY:h+a.height/2,halfWidth:a.width/2,halfHeight:a.height/2,radius:parseFloat(getComputedStyle(n).borderTopLeftRadius)},f()}i.addEventListener("webglcontextlost",a=>{a.preventDefault(),o=null}),i.addEventListener("webglcontextrestored",()=>{o=W(e),p()}),t.prepend(i);let x=new ResizeObserver(p);return x.observe(t),x.observe(document.body),a=>{u=a,f()}}var $=18,J=1e4,z=180/Math.PI,Q=(t,n)=>Math.max(-n,Math.min(n,t));function Z({beta:t,gamma:n}){var i;let e=t/z,o=n/z,r=(((i=screen.orientation)==null?void 0:i.angle)??window.orientation??0)/z,u=-Math.cos(e)*Math.sin(o),f=Math.sin(e),p=Math.cos(e)*Math.cos(o),x=u*Math.cos(r)-f*Math.sin(r),a=u*Math.sin(r)+f*Math.cos(r);return{side:Math.atan2(-x,Math.hypot(p,.4))*z,front:Math.atan2(a,p)*z,frontTrust:Math.min(1,Math.hypot(a,p)*2)}}function ee(t,n){let i=window.DeviceOrientationEvent,e=null,o=0,r=()=>{e=null};function u(l){if(l.beta===null||l.gamma===null)return;let{side:m,front:h,frontTrust:v}=Z(l);e??(e={side:m,front:h});let g=1-Math.exp(-Math.min(100,Math.max(0,l.timeStamp-o))/J);o=l.timeStamp;let y=w=>Q(w*(1-g),$),b=y(m-e.side),M=y((h-e.front+540)%360-180);e={side:m-b,front:h-M},n(b/$,M/$*v)}let f=()=>window.addEventListener("deviceorientation",u),p=!1;async function x(){if(!p){p=!0;try{let l=await i.requestPermission();document.removeEventListener("touchend",a),l==="granted"&&f()}catch{}p=!1}}function a(l){l.target.closest("a, button")||x()}return typeof i?.requestPermission=="function"?(document.addEventListener("touchend",a),x()):i&&f(),window.addEventListener("orientationchange",r),r}var te=500,c=document.querySelector(".card-stage"),F=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),_=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(c){let t=function(){for(let s of f){let d=0,S=0;for(let E=s;E&&E!==u&&u.contains(E);E=E.offsetParent)d+=E.offsetLeft,S+=E.offsetTop;s.style.setProperty("--center-x",`${u.clientWidth/2-d}px`),s.style.setProperty("--center-y",`${u.clientHeight/2-S}px`)}},n=function(s){let d=m?Math.min(s-m,64):16;m=s,w+=((M?420:110)-w)*(1-Math.exp(-d/180));let S=1-Math.exp(-d/w);h+=(g-h)*S,v+=(y-v)*S,c.hasAttribute("data-focused")||(b+=d/7e3*Math.PI*2);let E=Math.sin(b),q=-v*(F.matches?4:5),N=h*(F.matches?6:9),X=h*4,Y=v*3-E*4;c.style.setProperty("--tilt-x",`${q}deg`),c.style.setProperty("--tilt-y",`${N}deg`),c.style.setProperty("--follow-x",`${X}px`),c.style.setProperty("--follow-y",`${Y}px`),c.style.setProperty("--light-x",`${50+h*40}%`),c.style.setProperty("--light-y",`${50+v*40}%`),c.style.setProperty("--portrait-shadow-x",`${h*7}px`),c.style.setProperty("--portrait-shadow-y",`${8+v*5}px`);let H=(36+E*5)*(1-.75*Math.min(1,Math.hypot(h,v)));p?.({tiltX:q*a,tiltY:N*a,x:X,y:Y,height:H}),x?.(c.dataset.finish,h,v),l=requestAnimationFrame(n)},i=function(){!l&&R()&&(l=requestAnimationFrame(n))},e=function(){clearTimeout(A),M=!0,g=0,y=0},o=function(){let s=R();if(c.toggleAttribute("data-motion",s),s)t(),i();else{cancelAnimationFrame(l),P?.(),l=m=h=v=g=y=b=0;for(let d of["--tilt-x","--tilt-y","--follow-x","--follow-y","--light-x","--light-y","--portrait-shadow-x","--portrait-shadow-y"])c.style.removeProperty(d)}},r=function(){!_.matches||P||(P=ee(c,(s,d)=>{T||(T=!0,o()),!(!R()||F.matches||c.hasAttribute("data-focused"))&&(M=!1,g=s,y=d)}))},u=c.querySelector(".business-card"),f=u.querySelectorAll(".portrait, .identity, .contact, .experience-row"),p=j(c,u);c.toggleAttribute("data-simple-shadow",!p);let x=U(u);c.dataset.finish="pearl";let a=Math.PI/180,l=0,m=0,h=0,v=0,g=0,y=0,b=0,M=!1,w=110,A=0,L=!1,T=!1,P,R=()=>(F.matches||_.matches&&T)&&L&&!document.hidden;window.addEventListener("pointermove",s=>{if(!R()||s.pointerType==="touch")return;c.removeAttribute("data-focused");let d=c.getBoundingClientRect(),S=s.clientX>=d.left&&s.clientX<=d.right&&s.clientY>=d.top&&s.clientY<=d.bottom?1:.3;g=Math.max(-1,Math.min(1,(s.clientX-d.left)/d.width*2-1))*S,y=Math.max(-1,Math.min(1,(s.clientY-d.top)/d.height*2-1))*S,M=!1,clearTimeout(A),A=setTimeout(e,te)}),document.documentElement.addEventListener("pointerleave",e),window.addEventListener("pointercancel",e),c.addEventListener("focusin",s=>{let d=s.target.matches(":focus-visible");c.toggleAttribute("data-focused",d),d&&e()}),c.addEventListener("focusout",s=>{c.contains(s.relatedTarget)||c.removeAttribute("data-focused")}),window.addEventListener("blur",e),window.addEventListener("resize",e),document.addEventListener("visibilitychange",o),F.addEventListener("change",o),_.addEventListener("change",o),r(),_.addEventListener("change",r),new ResizeObserver(t).observe(u),document.fonts.ready.then(t),new IntersectionObserver(([s])=>{L=s.isIntersecting,o()}).observe(c)}})();
})();
