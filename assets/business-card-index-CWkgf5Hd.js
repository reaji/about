(() => { const scriptAddress = document.currentScript.src;
(()=>{var Lt=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(t=>{let o=t.textContent,n=document.createElement("span");n.className="id-mail";let e=document.createElement("span");e.className="id-words",e.textContent=o,n.append(e),t.replaceChildren(n);let r=document.createElement("span");r.className="sr-only",r.setAttribute("role","status"),t.after(r);let a=(s,m)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(i=>i.remove()),e.getAnimations().forEach(i=>i.cancel()),Lt.matches){s();return}let M=e.cloneNode(!0);M.classList.add("id-ghost"),M.setAttribute("aria-hidden","true");let A=e.offsetWidth;s();let T=e.offsetWidth,L=document.createElement("span");L.className="id-bar",n.append(M,L);let v=Math.max(A,T),w=(i,f)=>({clipPath:`inset(-3px ${i-f}px -3px 0)`}),P=(i,f)=>({clipPath:`inset(-3px ${i-v}px -3px ${f}px)`}),g={duration:m?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[b,z]=m?[0,v]:[v,0],[F,R]=m?[w,P]:[P,w],C=e.animate([F(T,b),F(T,z)],g);C.finished.then(()=>C.cancel(),()=>{}),M.animate([R(A,b),R(A,z)],g).finished.then(()=>M.remove(),()=>{}),L.animate({transform:[`translateX(${b}px)`,`translateX(${z}px)`]},g).finished.then(()=>L.remove(),()=>{}),L.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:g.duration,fill:"both"})},u=()=>{let s=t.closest(".id");s&&(n.style.minWidth=`${n.offsetWidth}px`);let m=s||window.innerWidth<421&&t.closest(".business-card");e.innerHTML=`${m?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,t.classList.add("is-copied")},h=()=>{e.textContent=o,n.style.minWidth="",t.classList.remove("is-copied")},x=!1,E;t.addEventListener("click",async s=>{if(!(s.metaKey||s.ctrlKey||s.shiftKey)){s.preventDefault();try{await navigator.clipboard.writeText(o)}catch{window.location.href=t.href;return}clearTimeout(E),E=setTimeout(()=>{x=!1,r.textContent="",a(h,!1)},1700),!x&&(x=!0,r.textContent="Email address saved to clipboard",a(u,!0))}})});var Pt={pearl:1,foil:2,secret:3,stardust:4},St=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Tt=`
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
  return vec4(pearlColor(hue), (0.07 + 0.35 * sheen) * (0.25 + 0.75 * lean));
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
`;function vt(t){let o=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,St],[t.FRAGMENT_SHADER,Tt]]){let a=t.createShader(e);t.shaderSource(a,r),t.compileShader(a),t.attachShader(o,a)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(o,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(e=>[e,t.getUniformLocation(o,e)]))}function zt(t){let o=document.createElement("canvas");o.className="card-finish",o.setAttribute("aria-hidden","true");let n=o.getContext("webgl",{antialias:!1,depth:!1}),e=n&&vt(n);if(!e)return null;let r;function a(){let h=r&&Pt[r.name];!e||!h||(n.uniform1f(e.mode,h),n.uniform2f(e.tilt,r.x,r.y),n.drawArrays(n.TRIANGLES,0,3))}function u(){if(!e)return;let h=Math.min(window.devicePixelRatio,2);o.width=Math.round(t.clientWidth*h),o.height=Math.round(t.clientHeight*h),n.viewport(0,0,o.width,o.height),n.uniform2f(e.size,t.clientWidth,t.clientHeight),n.uniform1f(e.density,h),n.uniform1f(e.headerWidth,t.querySelector(".profile").offsetWidth),a()}return o.addEventListener("webglcontextlost",h=>{h.preventDefault(),e=null}),o.addEventListener("webglcontextrestored",()=>{e=vt(n),u()}),t.prepend(o),new ResizeObserver(u).observe(t),(h,x,E)=>{r={name:h,x,y:E},a()}}var G=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],Ct=1600,Ft=1500;function gt(t,o,n){let e=[],r=0;return a=>{a<r||(e=[...e.filter(u=>a-u<o),a],!(e.length<t)&&(e=[],r=a+Ft,n()))}}function Rt(t,o){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let e=G.map(({name:i})=>{let f=document.createElement("span");return f.className="finish-swatch",f.dataset.swatch=i,f}),r=document.createElement("span");r.className="finish-title",n.append(...e,r);let a=document.createElement("div");a.className="finish-label",a.setAttribute("role","status"),document.body.append(n,a);let u=0,h=()=>G.findIndex(({name:i})=>i===t.dataset.finish);function x(i){let{name:f,label:S}=G[i];t.dataset.finish=f,r.textContent=S,a.textContent=S,e.forEach((_,$)=>_.toggleAttribute("data-selected",$===i))}let E=(i=1)=>(h()+i+G.length)%G.length;function s(){a.setAttribute("data-open",""),clearTimeout(u),u=setTimeout(()=>a.removeAttribute("data-open"),Ct)}function m(i){x(i),s(),o.showOff()}let M=!1,A=0,T=0;function L(){clearTimeout(T),!n.hasAttribute("data-open")&&(x(h()),a.removeAttribute("data-open"),n.setAttribute("data-open",""))}function v(){M=!1,clearTimeout(T),n.removeAttribute("data-open")}let w="",P=0;window.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||i.repeat||!o.canPlay())return;let f=i.key.toLowerCase();if(f==="z")M=!0,A=h(),T=setTimeout(L,160);else if(M&&f==="x")L(),x(E(i.shiftKey?-1:1)),o.showOff();else if(M&&f==="escape")x(A),v();else if(/^[a-z]$/.test(f)){w=(i.timeStamp-P<1500?w:"")+f,P=i.timeStamp;let S=G.findIndex(({words:_})=>_.some($=>w.endsWith($)));if(S<0)return;w="",m(S)}}),window.addEventListener("keyup",i=>{i.key.toLowerCase()==="z"&&v()}),window.addEventListener("blur",v);let g=()=>{o.canPlay()&&!M&&m(E())},b=gt(5,1e3,g),z=0,F=0;t.addEventListener("pointermove",i=>{if(i.pointerType==="touch")return;let f=i.clientX-F;Math.sign(f)===z?F=i.clientX:Math.abs(f)>70&&(z=Math.sign(f),F=i.clientX,b(i.timeStamp))});function R(i){if(i.target.closest("a")||!o.canPlay())return;let f=E();o.flip(()=>{x(f),s()})}t.addEventListener("mousedown",i=>{i.detail>1&&!i.target.closest("a")&&o.canPlay()&&i.preventDefault()}),t.addEventListener("dblclick",R);let C=null;return t.addEventListener("pointerup",i=>{if(i.pointerType!=="touch")return;let{timeStamp:f,clientX:S,clientY:_}=i,$=C&&f-C.time<320&&Math.hypot(S-C.x,_-C.y)<30;C=$?null:{time:f,x:S,y:_},$&&R(i)}),function(){let i=gt(4,1e3,g),f=0;window.addEventListener("devicemotion",({acceleration:S,timeStamp:_})=>{!S||S.x===null||Math.hypot(S.x,S.y,S.z)<15||_-f<90||(f=_,i(_))})}}var nt=300,_t=1400,xt=56,$t=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Xt=`
precision highp float;
uniform vec2 origin;
uniform vec2 halfSize;
uniform vec3 center;
uniform vec3 axisX;
uniform vec3 axisY;
uniform float ground;
uniform float radius;
uniform float canvasHeight;
uniform vec2 edgeFade;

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
  vec3 point = vec3(pixel * (1.0 + ground / ${_t}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  alpha *= smoothstep(0.0, edgeFade.x, canvasHeight - gl_FragCoord.y) * smoothstep(0.0, edgeFade.y, gl_FragCoord.y);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function yt(t){let o=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,$t],[t.FRAGMENT_SHADER,Xt]]){let a=t.createShader(e);t.shaderSource(a,r),t.compileShader(a),t.attachShader(o,a)}if(t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return null;t.useProgram(o),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(o,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight","edgeFade"].map(e=>[e,t.getUniformLocation(o,e)]))}function Wt(t,o){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let e=n.getContext("webgl",{antialias:!1,depth:!1}),r=e&&yt(e);if(!r)return null;let a,u;function h(){if(!r||!a||!u)return;let{tiltX:s,tiltY:m,x:M,y:A,z:T,height:L}=u,[v,w,P,g]=[Math.sin(s),Math.cos(s),Math.sin(m),Math.cos(m)],b=[g,P*v,-P*w],z=[0,w,v],F=Math.abs(b[2])*a.halfWidth+Math.abs(z[2])*a.halfHeight;e.uniform2f(r.origin,a.originX,a.originY),e.uniform2f(r.halfSize,a.halfWidth,a.halfHeight),e.uniform3f(r.center,M,A,T),e.uniform3fv(r.axisX,b),e.uniform3fv(r.axisY,z),e.uniform1f(r.ground,L+F),e.uniform1f(r.radius,a.radius),e.uniform1f(r.canvasHeight,n.height),e.uniform2f(r.edgeFade,a.fadeTop,a.fadeBottom),e.drawArrays(e.TRIANGLES,0,3)}function x(){let s=t.getBoundingClientRect(),m=document.body.getBoundingClientRect(),M=Math.floor(Math.min(nt,s.left-m.left)),A=Math.floor(Math.min(nt,s.top-m.top)),T=Math.floor(Math.min(nt,m.right-s.right)),L=Math.floor(Math.min(nt,m.bottom-s.bottom));n.width=Math.round(s.width+M+T),n.height=Math.round(s.height+A+L),n.style.cssText=`left: ${-M}px; top: ${-A}px; width: ${n.width}px; height: ${n.height}px`,e.viewport(0,0,n.width,n.height),a={originX:M+s.width/2,originY:A+s.height/2,halfWidth:s.width/2,halfHeight:s.height/2,fadeTop:Math.max(1,Math.min(xt,A)),fadeBottom:Math.max(1,Math.min(xt,L)),radius:parseFloat(getComputedStyle(o).borderTopLeftRadius)},h()}n.addEventListener("webglcontextlost",s=>{s.preventDefault(),r=null}),n.addEventListener("webglcontextrestored",()=>{r=yt(e),x()}),t.prepend(n);let E=new ResizeObserver(x);return E.observe(t),E.observe(document.body),s=>{u=s,h()}}var it=18,qt=1e4,Ht=2,Nt=800,Q=180/Math.PI,kt=(t,o)=>Math.max(-o,Math.min(o,t));function Bt({beta:t,gamma:o}){var n;let e=t/Q,r=o/Q,a=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/Q,u=-Math.cos(e)*Math.sin(r),h=Math.sin(e),x=Math.cos(e)*Math.cos(r),E=u*Math.cos(a)-h*Math.sin(a),s=u*Math.sin(a)+h*Math.cos(a);return{side:Math.atan2(-E,Math.hypot(x,.4))*Q,front:Math.atan2(s,x)*Q,frontTrust:Math.min(1,Math.hypot(s,x)*2)}}function Dt(t,o){let n=window.DeviceOrientationEvent,e=null,r=0,a=null,u=!1,h=0,x=(v,w)=>(w-v+540)%360-180;function E(){e=a=null,u=!1,clearTimeout(h)}function s(){u=!0,o(0,0,!0)}function m(v){if(v.beta===null||v.gamma===null)return;let{side:w,front:P,frontTrust:g}=Bt(v);if((!a||Math.hypot(w-a.side,x(a.front,P)*g)>Ht)&&(a={side:w,front:P},u&&(e=null),u=!1,clearTimeout(h),h=setTimeout(s,Nt)),u)return;e??(e={side:w,front:P});let b=1-Math.exp(-Math.min(100,Math.max(0,v.timeStamp-r))/qt);r=v.timeStamp;let z=C=>kt(C*(1-b),it),F=z(w-e.side),R=z(x(e.front,P));e={side:w-F,front:P-R},o(F/it,R/it*g,!1)}let M=()=>window.addEventListener("deviceorientation",m),A=!1;async function T(){if(!A){A=!0;try{let v=await n.requestPermission();document.removeEventListener("touchend",L),v==="granted"&&M()}catch{}A=!1}}function L(v){v.target.closest("a, button")||T()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",L),T()):n&&M(),window.addEventListener("orientationchange",E),E}var It=500,rt=450,wt=950,st=2800,Ot=1e3,lt=3150,bt=36,Yt=4,Mt=90,Ut=1500,l=document.querySelector(".card-stage"),Y=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),H=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(l){let t=function(){for(let c of M){let d=0,p=0;for(let y=c;y&&y!==m&&m.contains(y);y=y.offsetParent)d+=y.offsetLeft,p+=y.offsetTop;c.style.setProperty("--center-x",`${m.clientWidth/2-d}px`),c.style.setProperty("--center-y",`${m.clientHeight/2-p}px`)}},o=function(c,d,p,y){let D=c-d,I=p+D/rt,O=Math.exp(-y/rt);return[d+(D+I*y)*O,(p-I*y/rt)*O]},n=function(c){if(N<=0)return 0;N-=c;let d=1-Math.max(0,N)/wt,p=d<.5?4*d**3:1-(2-2*d)**3/2;return p<.5?p*180:(k?.(),k=null,N<=0&&(X=st),p*180-180)},e=function(c){if(B<=0)return{y:0,z:0,bow:0,lift:1};B-=c;let d=lt-Math.max(0,B),p=(W,et)=>Math.max(0,Math.min(1,(d-W)/(et-W))),y=W=>W**3*(W*(W*6-15)+10),D=(1-p(0,900))**3,I=y(p(200,750)),O=y(p(500,1300)),U=y(p(550,1400)),tt=y(p(1530,2300)**.8),K=y(p(2450,lt));return{y:-ot*(1-tt)-Mt*(1-O)-(ct-ot-Mt)*D,z:90*(1-U)-(bt-2)*U*(1-K),bow:-(4+6*I)*(1-U),lift:K}},r=function(c){let d=P?Math.max(1,Math.min(c-P,64)):16;if(P=c,X>0){X-=d;let q=1-Math.max(0,X)/st,J=Math.sin(q*Math.PI)*.9;R=-Math.cos(q*Math.PI*3)*J,C=-Math.sin(q*Math.PI*3)*J,f=!1,X<=0&&u()}let p=e(d),y=B>0;l.toggleAttribute("data-arriving",y);let D=y?0:R,I=y?0:C;if(y&&(S=420),S+=((f?420:110)-S)*(1-Math.exp(-d/180)),f)[g,z]=o(g,D,z,d),[b,F]=o(b,I,F,d);else{let q=1-Math.exp(-d/S),J=(D-g)*q,pt=(I-b)*q;g+=J,b+=pt,z=J/d,F=pt/d}!l.hasAttribute("data-focused")&&!y&&(i+=d/7e3*Math.PI*2);let O=Math.sin(i),U=-b*(Y.matches?4:5)+p.bow,tt=n(d),K=Math.sin(tt*v),W=g*(Y.matches?6:9)+tt,et=g*4,dt=b*3-O*4+p.y;l.style.setProperty("--tilt-x",`${U}deg`),l.style.setProperty("--tilt-y",`${W}deg`),l.style.setProperty("--follow-x",`${et}px`),l.style.setProperty("--follow-y",`${dt}px`),l.style.setProperty("--push",`${p.z-Math.abs(K)*m.offsetWidth*.4}px`),l.style.setProperty("--tuck",`${p.lift*(1-Math.abs(K))}`),l.style.setProperty("--light-x",`${50+g*40}%`),l.style.setProperty("--light-y",`${50+b*40}%`);let ft=Math.hypot(g,b),ht=1-Math.exp(-ft*4),ut=ht/Math.max(ft,.001);l.style.setProperty("--foil",ht),l.style.setProperty("--foil-x",g*ut),l.style.setProperty("--foil-y",b*ut),l.style.setProperty("--portrait-shadow-x",`${g*7}px`),l.style.setProperty("--portrait-shadow-y",`${8+b*5}px`);let Et=(bt+O*5)*(1-.75*Math.min(1,Math.hypot(g,b)));A?.({tiltX:U*v,tiltY:W*v,x:et,y:dt,z:p.z,height:Et});let mt=q=>Math.max(-1,Math.min(1,q));T?.(l.dataset.finish,mt(g+K),mt(b)),w=requestAnimationFrame(r)},a=function(){!w&&j()&&(w=requestAnimationFrame(r))},u=function(){clearTimeout(_),X=0,f=!0,R=0,C=0},h=function(){let c=j();if(l.toggleAttribute("data-motion",c),c)t(),a();else{cancelAnimationFrame(w),l.removeAttribute("data-arriving"),Z?.(),w=P=g=b=z=F=R=C=i=X=N=B=0,k?.(),k=null;for(let d of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])l.style.removeProperty(d)}},x=function(){V||!H.matches||(V=!0,h())},E=function(){if(!H.matches||Z)return;let c=!1;Z=Dt(l,(d,p,y)=>{c||(c=!0,At()),x(),!(!j()||Y.matches||X>0||l.hasAttribute("data-focused"))&&(f=y,R=d,C=p)})},s=function(){if(!at()||document.hidden||(document.removeEventListener("visibilitychange",s),l.dataset.arrival="done",V||(V=H.matches),$=!0,h(),!Y.matches&&!H.matches))return;let c=l.getBoundingClientRect();ct=Math.max(0,c.bottom)+240,ot=c.bottom-l.querySelector(".greeting").getBoundingClientRect().top+Yt,B=Ot+lt},m=l.querySelector(".business-card"),M=m.querySelectorAll(".portrait, .identity, .contact, .experience-row"),A=Wt(l,m);l.toggleAttribute("data-simple-shadow",!A);let T=zt(m);l.dataset.finish="pearl";let L=m.querySelector("h1");L.dataset.foil=L.textContent;let v=Math.PI/180,w=0,P=0,g=0,b=0,z=0,F=0,R=0,C=0,i=0,f=!1,S=110,_=0,$=!1,V=!1,Z,X=0,N=0,k=null,B=0,ct=0,ot=0,at=()=>l.dataset.arrival==="waiting",j=()=>!at()&&(Y.matches||H.matches&&V)&&$&&!document.hidden;window.addEventListener("pointermove",c=>{if(!j()||c.pointerType==="touch")return;l.removeAttribute("data-focused");let d=l.getBoundingClientRect(),p=c.clientX>=d.left&&c.clientX<=d.right&&c.clientY>=d.top&&c.clientY<=d.bottom?1:.3;R=Math.max(-1,Math.min(1,(c.clientX-d.left)/d.width*2-1))*p,C=Math.max(-1,Math.min(1,(c.clientY-d.top)/d.height*2-1))*p,X=0,f=!1,clearTimeout(_),_=setTimeout(u,It)}),document.documentElement.addEventListener("pointerleave",u),window.addEventListener("pointercancel",u),l.addEventListener("focusin",c=>{let d=c.target.matches(":focus-visible");l.toggleAttribute("data-focused",d),d&&u()}),l.addEventListener("focusout",c=>{l.contains(c.relatedTarget)||l.removeAttribute("data-focused")}),window.addEventListener("blur",u),window.addEventListener("resize",u),document.addEventListener("visibilitychange",h),Y.addEventListener("change",h),H.addEventListener("change",h);let At=Rt(l,{canPlay:()=>(Y.matches||H.matches)&&!at()&&B<=0,showOff(){x(),X=st},flip(c){x(),!(N>0||!j())&&(u(),N=wt,k=c)}});E(),H.addEventListener("change",E),new ResizeObserver(t).observe(m),document.fonts.ready.then(t),new IntersectionObserver(([c])=>{$=c.isIntersecting,h()}).observe(l),l.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,m.querySelector(".portrait").decode()]),new Promise(c=>{setTimeout(c,Ut)})]).then(()=>{document.addEventListener("visibilitychange",s),s()})}})();
})();
