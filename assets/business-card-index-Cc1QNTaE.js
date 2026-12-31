(() => { const scriptAddress = document.currentScript.src;
(()=>{var Pt=window.matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll("a[data-copy-email]").forEach(t=>{let i=t.textContent,n=document.createElement("span");n.className="id-mail";let e=document.createElement("span");e.className="id-words",e.textContent=i,n.append(e),t.replaceChildren(n);let r=document.createElement("span");r.className="sr-only",r.setAttribute("role","status"),t.after(r);let a=(c,u)=>{if(n.querySelectorAll(".id-ghost, .id-bar").forEach(o=>o.remove()),e.getAnimations().forEach(o=>o.cancel()),Pt.matches){c();return}let M=e.cloneNode(!0);M.classList.add("id-ghost"),M.setAttribute("aria-hidden","true");let E=e.offsetWidth;c();let T=e.offsetWidth,b=document.createElement("span");b.className="id-bar",n.append(M,b);let x=Math.max(E,T),A=(o,m)=>({clipPath:`inset(-3px ${o-m}px -3px 0)`}),P=(o,m)=>({clipPath:`inset(-3px ${o-x}px -3px ${m}px)`}),z={duration:u?460:380,easing:"cubic-bezier(0.6, 0, 0.25, 1)",fill:"both"},[w,v]=u?[0,x]:[x,0],[R,$]=u?[A,P]:[P,A],F=e.animate([R(T,w),R(T,v)],z);F.finished.then(()=>F.cancel(),()=>{}),M.animate([$(E,w),$(E,v)],z).finished.then(()=>M.remove(),()=>{}),b.animate({transform:[`translateX(${w}px)`,`translateX(${v}px)`]},z).finished.then(()=>b.remove(),()=>{}),b.animate({opacity:[0,1,1,0],offset:[0,.15,.7,1]},{duration:z.duration,fill:"both"})},h=()=>{let c=t.closest(".id");c&&(n.style.minWidth=`${n.offsetWidth}px`);let u=c||window.innerWidth<421&&t.closest(".business-card");e.innerHTML=`${u?"Copied":"Saved to clipboard"}<svg viewBox="0 0 12 12" aria-hidden="true"><path pathLength="1" d="M2 6.5 4.8 9.2 10 3.2"/></svg>`,t.classList.add("is-copied")},f=()=>{e.textContent=i,n.style.minWidth="",t.classList.remove("is-copied")},g=!1,S;t.addEventListener("click",async c=>{if(!(c.metaKey||c.ctrlKey||c.shiftKey)){c.preventDefault();try{await navigator.clipboard.writeText(i)}catch{window.location.href=t.href;return}clearTimeout(S),S=setTimeout(()=>{g=!1,r.textContent="",a(f,!1)},1700),!g&&(g=!0,r.textContent="Email address saved to clipboard",a(h,!0))}})});var St={pearl:1,foil:2,secret:3,stardust:4},Tt=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,zt=`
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
`;function gt(t){let i=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,Tt],[t.FRAGMENT_SHADER,zt]]){let a=t.createShader(e);t.shaderSource(a,r),t.compileShader(a),t.attachShader(i,a)}if(t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))return null;t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(i,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["size","tilt","density","mode","headerWidth"].map(e=>[e,t.getUniformLocation(i,e)]))}function Ft(t){let i=document.createElement("canvas");i.className="card-finish",i.setAttribute("aria-hidden","true");let n=i.getContext("webgl",{antialias:!1,depth:!1}),e=n&&gt(n);if(!e)return null;let r;function a(){let f=r&&St[r.name];!e||!f||(n.uniform1f(e.mode,f),n.uniform2f(e.tilt,r.x,r.y),n.drawArrays(n.TRIANGLES,0,3))}function h(){if(!e)return;let f=Math.min(window.devicePixelRatio,2);i.width=Math.round(t.clientWidth*f),i.height=Math.round(t.clientHeight*f),n.viewport(0,0,i.width,i.height),n.uniform2f(e.size,t.clientWidth,t.clientHeight),n.uniform1f(e.density,f),n.uniform1f(e.headerWidth,t.querySelector(".profile").offsetWidth),a()}return i.addEventListener("webglcontextlost",f=>{f.preventDefault(),e=null}),i.addEventListener("webglcontextrestored",()=>{e=gt(n),h()}),t.prepend(i),new ResizeObserver(h).observe(t),(f,g,S)=>{r={name:f,x:g,y:S},a()}}var V=[{name:"pearl",label:"Pearl",words:["pearl"]},{name:"foil",label:"Holo edge",words:["holo"]},{name:"secret",label:"Hidden pattern",words:["hidden","pattern"]},{name:"stardust",label:"Stardust",words:["stardust"]},{name:"ink",label:"Foil name",words:["foil"]},{name:"original",label:"Original",words:["original"]}],Rt=1600,Ct=1500;function xt(t,i,n){let e=[],r=0;return a=>{a<r||(e=[...e.filter(h=>a-h<i),a],!(e.length<t)&&(e=[],r=a+Ct,n()))}}function $t(t,i){let n=document.createElement("div");n.className="finish-panel",n.setAttribute("aria-hidden","true");let e=V.map(({name:o})=>{let m=document.createElement("span");return m.className="finish-swatch",m.dataset.swatch=o,m}),r=document.createElement("span");r.className="finish-title",n.append(...e,r);let a=document.createElement("div");a.className="finish-label",a.setAttribute("role","status"),document.body.append(n,a);let h=0,f=()=>V.findIndex(({name:o})=>o===t.dataset.finish);function g(o){let{name:m,label:L}=V[o];t.dataset.finish=m,r.textContent=L,a.textContent=L,e.forEach((C,X)=>C.toggleAttribute("data-selected",X===o))}let S=(o=1)=>(f()+o+V.length)%V.length;function c(){a.setAttribute("data-open",""),clearTimeout(h),h=setTimeout(()=>a.removeAttribute("data-open"),Rt)}function u(o){g(o),c(),i.showOff()}let M=!1,E=0,T=0;function b(){clearTimeout(T),!n.hasAttribute("data-open")&&(g(f()),a.removeAttribute("data-open"),n.setAttribute("data-open",""))}function x(){M=!1,clearTimeout(T),n.removeAttribute("data-open")}let A="",P=0;window.addEventListener("keydown",o=>{if(o.metaKey||o.ctrlKey||o.altKey||o.repeat||!i.canPlay())return;let m=o.key.toLowerCase();if(m==="z")M=!0,E=f(),T=setTimeout(b,160);else if(M&&m==="x")b(),g(S(o.shiftKey?-1:1)),i.showOff();else if(M&&m==="escape")g(E),x();else if(/^[a-z]$/.test(m)){A=(o.timeStamp-P<1500?A:"")+m,P=o.timeStamp;let L=V.findIndex(({words:C})=>C.some(X=>A.endsWith(X)));if(L<0)return;A="",u(L)}}),window.addEventListener("keyup",o=>{o.key.toLowerCase()==="z"&&x()}),window.addEventListener("blur",x);let z=()=>{i.canPlay()&&!M&&u(S())},w=xt(5,1e3,z),v=0,R=0;t.addEventListener("pointermove",o=>{if(o.pointerType==="touch")return;let m=o.clientX-R;Math.sign(m)===v?R=o.clientX:Math.abs(m)>70&&(v=Math.sign(m),R=o.clientX,w(o.timeStamp))});function $(o){if(o.target.closest("a")||!i.canPlay())return;let m=S();i.flip(()=>{g(m),c()})}t.addEventListener("mousedown",o=>{o.detail>1&&!o.target.closest("a")&&i.canPlay()&&o.preventDefault()}),t.addEventListener("dblclick",$);let F=null;return t.addEventListener("pointerup",o=>{if(o.pointerType!=="touch")return;let{timeStamp:m,clientX:L,clientY:C}=o,X=F&&m-F.time<320&&Math.hypot(L-F.x,C-F.y)<30;F=X?null:{time:m,x:L,y:C},X&&$(o)}),function(){let o=xt(4,1e3,z),m=0;window.addEventListener("devicemotion",({acceleration:L,timeStamp:C})=>{!L||L.x===null||Math.hypot(L.x,L.y,L.z)<15||C-m<90||(m=C,o(C))})}}var nt=300,Xt=1400,yt=56,_t=`
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`,Wt=`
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
  vec3 point = vec3(pixel * (1.0 + ground / ${Xt}.0), -ground);
  float key = shadowFrom(point, vec3(0.0, -320.0, 960.0 - ground), 400.0, 0.085);
  float fill = shadowFrom(point, vec3(0.0, -60.0, 1000.0 - ground), 800.0, 0.06);
  float alpha = 1.0 - (1.0 - key) * (1.0 - fill);
  alpha *= smoothstep(0.0, edgeFade.x, canvasHeight - gl_FragCoord.y) * smoothstep(0.0, edgeFade.y, gl_FragCoord.y);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(0.0, 0.0, 0.0, max(0.0, alpha + noise / 255.0 * step(0.002, alpha)));
}
`;function wt(t){let i=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,_t],[t.FRAGMENT_SHADER,Wt]]){let a=t.createShader(e);t.shaderSource(a,r),t.compileShader(a),t.attachShader(i,a)}if(t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))return null;t.useProgram(i),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(i,"position");return t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),Object.fromEntries(["origin","halfSize","center","axisX","axisY","ground","radius","canvasHeight","edgeFade"].map(e=>[e,t.getUniformLocation(i,e)]))}function qt(t,i){let n=document.createElement("canvas");n.className="card-shadow",n.setAttribute("aria-hidden","true");let e=n.getContext("webgl",{antialias:!1,depth:!1}),r=e&&wt(e);if(!r)return null;let a,h;function f(){if(!r||!a||!h)return;let{tiltX:c,tiltY:u,x:M,y:E,z:T,height:b}=h,[x,A,P,z]=[Math.sin(c),Math.cos(c),Math.sin(u),Math.cos(u)],w=[z,P*x,-P*A],v=[0,A,x],R=Math.abs(w[2])*a.halfWidth+Math.abs(v[2])*a.halfHeight;e.uniform2f(r.origin,a.originX,a.originY),e.uniform2f(r.halfSize,a.halfWidth,a.halfHeight),e.uniform3f(r.center,M,E,T),e.uniform3fv(r.axisX,w),e.uniform3fv(r.axisY,v),e.uniform1f(r.ground,b+R),e.uniform1f(r.radius,a.radius),e.uniform1f(r.canvasHeight,n.height),e.uniform2f(r.edgeFade,a.fadeTop,a.fadeBottom),e.drawArrays(e.TRIANGLES,0,3)}function g(){let c=t.getBoundingClientRect(),u=document.body.getBoundingClientRect(),M=Math.floor(Math.min(nt,c.left-u.left)),E=Math.floor(Math.min(nt,c.top-u.top)),T=Math.floor(Math.min(nt,u.right-c.right)),b=Math.floor(Math.min(nt,u.bottom-c.bottom));n.width=Math.round(c.width+M+T),n.height=Math.round(c.height+E+b),n.style.cssText=`left: ${-M}px; top: ${-E}px; width: ${n.width}px; height: ${n.height}px`,e.viewport(0,0,n.width,n.height),a={originX:M+c.width/2,originY:E+c.height/2,halfWidth:c.width/2,halfHeight:c.height/2,fadeTop:Math.max(1,Math.min(yt,E)),fadeBottom:Math.max(1,Math.min(yt,b)),radius:parseFloat(getComputedStyle(i).borderTopLeftRadius)},f()}n.addEventListener("webglcontextlost",c=>{c.preventDefault(),r=null}),n.addEventListener("webglcontextrestored",()=>{r=wt(e),g()}),t.prepend(n);let S=new ResizeObserver(g);return S.observe(t),S.observe(document.body),c=>{h=c,f()}}var rt=18,Ht=1e4,kt=2,Nt=800,Q=180/Math.PI,Dt=(t,i)=>Math.max(-i,Math.min(i,t));function It({beta:t,gamma:i}){var n;let e=t/Q,r=i/Q,a=(((n=screen.orientation)==null?void 0:n.angle)??window.orientation??0)/Q,h=-Math.cos(e)*Math.sin(r),f=Math.sin(e),g=Math.cos(e)*Math.cos(r),S=h*Math.cos(a)-f*Math.sin(a),c=h*Math.sin(a)+f*Math.cos(a);return{side:Math.atan2(-S,Math.hypot(g,.4))*Q,front:Math.atan2(c,g)*Q,frontTrust:Math.min(1,Math.hypot(c,g)*2)}}function Bt(t,i){let n=window.DeviceOrientationEvent,e=null,r=0,a=null,h=!1,f=0,g=(x,A)=>(A-x+540)%360-180;function S(){e=a=null,h=!1,clearTimeout(f)}function c(){h=!0,i(0,0,!0)}function u(x){if(x.beta===null||x.gamma===null)return;let{side:A,front:P,frontTrust:z}=It(x);if((!a||Math.hypot(A-a.side,g(a.front,P)*z)>kt)&&(a={side:A,front:P},h&&(e=null),h=!1,clearTimeout(f),f=setTimeout(c,Nt)),h)return;e??(e={side:A,front:P});let w=1-Math.exp(-Math.min(100,Math.max(0,x.timeStamp-r))/Ht);r=x.timeStamp;let v=F=>Dt(F*(1-w),rt),R=v(A-e.side),$=v(g(e.front,P));e={side:A-R,front:P-$},i(R/rt,$/rt*z,!1)}let M=()=>window.addEventListener("deviceorientation",u),E=!1;async function T(){if(!E){E=!0;try{let x=await n.requestPermission();document.removeEventListener("touchend",b),x==="granted"&&M()}catch{}E=!1}}function b(x){x.target.closest("a, button")||T()}return typeof n?.requestPermission=="function"?(document.addEventListener("touchend",b),T()):n&&M(),window.addEventListener("orientationchange",S),S}var Ot=500,lt=450,bt=950,st=2800,Yt=1e3,ct=3150,Mt=36,Ut=4,At=90,Kt=1500,d=document.querySelector(".card-stage"),Y=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"),H=window.matchMedia("(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)");if(d){let t=function(){for(let l of M){let s=0,p=0;for(let y=l;y&&y!==u&&u.contains(y);y=y.offsetParent)s+=y.offsetLeft,p+=y.offsetTop;l.style.setProperty("--center-x",`${u.clientWidth/2-s}px`),l.style.setProperty("--center-y",`${u.clientHeight/2-p}px`)}},i=function(l,s,p,y){let I=l-s,B=p+I/lt,O=Math.exp(-y/lt);return[s+(I+B*y)*O,(p-B*y/lt)*O]},n=function(l){if(k<=0)return 0;k-=l;let s=1-Math.max(0,k)/bt,p=s<.5?4*s**3:1-(2-2*s)**3/2;return p<.5?p*180:(N?.(),N=null,k<=0&&(_=st),p*180-180)},e=function(l){if(D<=0)return{y:0,z:0,bow:0,lift:1};D-=l;let s=ct-Math.max(0,D),p=(W,et)=>Math.max(0,Math.min(1,(s-W)/(et-W))),y=W=>W**3*(W*(W*6-15)+10),I=(1-p(0,900))**3,B=y(p(200,750)),O=y(p(500,1300)),U=y(p(550,1400)),tt=y(p(1530,2300)**.8),K=y(p(2450,ct));return{y:-it*(1-tt)-At*(1-O)-(dt-it-At)*I,z:90*(1-U)-(Mt-2)*U*(1-K),bow:-(4+6*B)*(1-U),lift:K}},r=function(l){let s=z?Math.max(1,Math.min(l-z,64)):16;if(z=l,_>0){_-=s;let q=1-Math.max(0,_)/st,J=Math.sin(q*Math.PI)*.9;F=-Math.cos(q*Math.PI*3)*J,o=-Math.sin(q*Math.PI*3)*J,L=!1,_<=0&&h()}let p=e(s),y=D>0;d.toggleAttribute("data-arriving",y);let I=y?0:F,B=y?0:o;if(y&&(C=420),C+=((L?420:110)-C)*(1-Math.exp(-s/180)),L)[w,R]=i(w,I,R,s),[v,$]=i(v,B,$,s);else{let q=1-Math.exp(-s/C),J=(I-w)*q,vt=(B-v)*q;w+=J,v+=vt,R=J/s,$=vt/s}!d.hasAttribute("data-focused")&&!y&&(m+=s/7e3*Math.PI*2);let O=Math.sin(m),U=-v*(Y.matches?4:5)+p.bow,tt=n(s),K=Math.sin(tt*A),W=w*(Y.matches?6:9)+tt,et=w*4,ft=v*3-O*4+p.y;d.style.setProperty("--tilt-x",`${U}deg`),d.style.setProperty("--tilt-y",`${W}deg`),d.style.setProperty("--follow-x",`${et}px`),d.style.setProperty("--follow-y",`${ft}px`),d.style.setProperty("--push",`${p.z-Math.abs(K)*u.offsetWidth*.4}px`),d.style.setProperty("--tuck",`${p.lift*(1-Math.abs(K))}`),d.style.setProperty("--light-x",`${50+w*40}%`),d.style.setProperty("--light-y",`${50+v*40}%`);let ht=Math.hypot(w,v),ut=1-Math.exp(-ht*4),mt=ut/Math.max(ht,.001);d.style.setProperty("--foil",ut),d.style.setProperty("--foil-x",w*mt),d.style.setProperty("--foil-y",v*mt),d.style.setProperty("--portrait-shadow-x",`${w*7}px`),d.style.setProperty("--portrait-shadow-y",`${8+v*5}px`);let Lt=(Mt+O*5)*(1-.75*Math.min(1,Math.hypot(w,v)));E?.({tiltX:U*A,tiltY:W*A,x:et,y:ft,z:p.z,height:Lt});let pt=q=>Math.max(-1,Math.min(1,q));T?.(d.dataset.finish,pt(w+K),pt(v)),P=requestAnimationFrame(r)},a=function(){!P&&j()&&(P=requestAnimationFrame(r))},h=function(){clearTimeout(X),_=0,L=!0,F=0,o=0},f=function(){let l=j();if(d.toggleAttribute("data-motion",l),l)t(),a();else{cancelAnimationFrame(P),d.removeAttribute("data-arriving"),Z?.(),P=z=w=v=R=$=F=o=m=_=k=D=0,N?.(),N=null;for(let s of["--tilt-x","--tilt-y","--follow-x","--follow-y","--push","--tuck","--light-x","--light-y","--foil","--foil-x","--foil-y","--portrait-shadow-x","--portrait-shadow-y"])d.style.removeProperty(s)}},g=function(){G||!H.matches||(G=!0,f())},S=function(){if(!H.matches||Z)return;let l=!1;Z=Bt(d,(s,p,y)=>{l||(l=!0,Et()),g(),!(!j()||Y.matches||_>0||d.hasAttribute("data-focused"))&&(L=y,F=s,o=p)})},c=function(){if(!at()||document.hidden||(document.removeEventListener("visibilitychange",c),d.dataset.arrival="done",G||(G=H.matches),ot=!0,f(),!Y.matches&&!H.matches))return;let l=d.getBoundingClientRect();dt=Math.max(0,l.bottom)+240,it=l.bottom-d.querySelector(".greeting").getBoundingClientRect().top+Ut,D=Yt+ct},u=d.querySelector(".business-card"),M=u.querySelectorAll(".portrait, .identity, .contact, .experience-row"),E=qt(d,u);d.toggleAttribute("data-simple-shadow",!E);let T=Ft(u);d.dataset.finish="pearl";let b=null;u.addEventListener("click",l=>{if(l.pointerType!=="touch")return;let s=l.target.closest(".experience-row");b?.removeAttribute("data-years"),b=s===b?null:s,b?.setAttribute("data-years","")});let x=u.querySelector("h1");x.dataset.foil=x.textContent;let A=Math.PI/180,P=0,z=0,w=0,v=0,R=0,$=0,F=0,o=0,m=0,L=!1,C=110,X=0,ot=!1,G=!1,Z,_=0,k=0,N=null,D=0,dt=0,it=0,at=()=>d.dataset.arrival==="waiting",j=()=>!at()&&(Y.matches||H.matches&&G)&&ot&&!document.hidden;window.addEventListener("pointermove",l=>{if(!j()||l.pointerType==="touch")return;d.removeAttribute("data-focused");let s=d.getBoundingClientRect(),p=l.clientX>=s.left&&l.clientX<=s.right&&l.clientY>=s.top&&l.clientY<=s.bottom?1:.3;F=Math.max(-1,Math.min(1,(l.clientX-s.left)/s.width*2-1))*p,o=Math.max(-1,Math.min(1,(l.clientY-s.top)/s.height*2-1))*p,_=0,L=!1,clearTimeout(X),X=setTimeout(h,Ot)}),document.documentElement.addEventListener("pointerleave",h),window.addEventListener("pointercancel",h),d.addEventListener("focusin",l=>{let s=l.target.matches(":focus-visible");d.toggleAttribute("data-focused",s),s&&h()}),d.addEventListener("focusout",l=>{d.contains(l.relatedTarget)||d.removeAttribute("data-focused")}),window.addEventListener("blur",h),window.addEventListener("resize",h),document.addEventListener("visibilitychange",f),Y.addEventListener("change",f),H.addEventListener("change",f);let Et=$t(d,{canPlay:()=>(Y.matches||H.matches)&&!at()&&D<=0,showOff(){g(),_=st},flip(l){g(),!(k>0||!j())&&(h(),k=bt,N=l)}});S(),H.addEventListener("change",S),new ResizeObserver(t).observe(u),document.fonts.ready.then(t),new IntersectionObserver(([l])=>{ot=l.isIntersecting,f()}).observe(d),d.dataset.arrival="waiting",Promise.race([Promise.allSettled([document.fonts.ready,u.querySelector(".portrait").decode()]),new Promise(l=>{setTimeout(l,Kt)})]).then(()=>{document.addEventListener("visibilitychange",c),c()})}})();
})();
