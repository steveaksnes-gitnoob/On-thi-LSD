// Mèo 3D: dựng hình trực tiếp bằng WebGL, không dùng thư viện ngoài. Máy không hỗ trợ thì hiện hình vẽ W.linhVat().
// Bình thường: mèo thở, chớp mắt, nhìn theo con trỏ. W.meo3D.ngo(): giật mình, dí sát mặt méo vào ống kính, mắt lờ đờ, lè lưỡi, chấm sáng lóe phía sau.
(function () {
  const DINH = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const HINH = `precision highp float;
uniform vec2 R; uniform mat3 M; uniform vec4 E; uniform vec4 G; uniform vec3 K; uniform float X;
// E: mí mắt, miệng, lưỡi, ánh sáng. G: hướng nhìn x y, độ lé, thời gian. K: tai, thở, chói. X: mặt meme (0 thường, 1 dí sát ống kính)
const vec3 TAM=vec3(0.,-.7,-.2);
vec3 MAT; float RIA=1., BK, BEN=1.;
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cn(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,c=b-a;float h=clamp(dot(q,c)/dot(c,c),0.,1.);return length(q-c*h)-mix(r,s,h);}
vec3 dau(vec3 p){return M*(p-TAM)+TAM;}
float mieng(vec3 q){vec3 u=q-vec3(.05*X,-.5-.1*E.y-.03*X,.93);u.y-=X*(.6*u.x*u.x+.16*u.x);u.x*=1.+X*(u.x>0.?-.25:.25);return el(u,vec3(.06+(.13+.17*X)*E.y,.015+(.17-.02*X)*E.y,.34+.1*X));}
// Mí trên và mí dưới: âm là chỗ da che mắt
float mi(vec3 v){return min(E.x-(v.y+mix(.12,-.28,X)*v.x),v.y-.12*v.x+mix(.4,.115,X));}
float taiTrong(vec3 s){s.z=(s.z-.02)*1.9;return cn(s,vec3(.6,.6,.44),mix(vec3(.79+K.x*.1,1.0+K.x*.05,.12),vec3(1.12,.74,.0),X),.24,.05);}
vec2 gan(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
vec2 map(vec3 p){
  vec3 q=dau(p),s=vec3(sqrt(q.x*q.x+.0012),q.yz);
  float lech=X*smoothstep(-.25,.25,q.x);
  float d=el(q,vec3(1.03,.88,.86));
  d=sm(d,length(s-vec3(.56,-.3,.26))-.48,.4);
  d=sm(d,length(q-vec3(0.,-.5-.14*E.y,.58))-.25-.05*X,.2);
  vec3 t=s;t.z*=1.9;
  float tai=cn(t,vec3(.56,.5,0.),mix(vec3(.82+K.x*.1,1.14+K.x*.06,0.),vec3(1.2,.82,-.2),X),.41,.08);
  tai=max(tai,-taiTrong(s));
  d=sm(d,tai*.6,.1);
  d=sm(d,length(s-vec3(.14+.09*X,-.3+.03*X+.05*lech,.76+.03*X))-.19-.06*X-.03*lech,.12);
  if(E.y>.02)d=max(d,-mieng(q));
  float b=el(p-vec3(0.,-2.05,-.35),vec3(1.02+K.y,1.22,.85));
  vec2 r=vec2(sm(d,b,.4),1.);
  vec3 v=s-MAT;
  float ben=q.x>0.?1.:-1.,bk=BK*(1.+.12*X*ben);
  r=gan(r,length(v)-bk,2.);
  r=gan(r,max(length(v)-bk-.022,mi(v)),1.);
  vec3 mu=q-vec3(0.,-.17+.02*X,.95+.06*X);mu.x*=1.+X*clamp(.35-mu.y*4.5,0.,.85);
  r=gan(r,.85*el(mu,mix(vec3(.095,.062,.07),vec3(.165,.1,.075),X)),3.);
  if(E.z>.03){vec3 u=q-vec3(.03*X,-.6-.13*E.z+.02*X,.98+.02*X);u.z+=u.y*.3+u.y*u.y*.9;
    r=gan(r,.7*(el(u,vec3(.165+.045*X,.09+(.2-.055*X)*E.z,.075))+.012*exp(-u.x*u.x*900.)),5.);}
  if(X>.4&&E.y>.4)r=gan(r,cn(s,vec3(.215,-.43,.95),vec3(.21,-.43-.07*X,.96),.026,.01),7.);
  if(RIA<.5)return r;
  vec3 w=s;w.y+=.1*(w.x-.3)*(w.x-.3);
  float ria=min(cn(w,vec3(.3,-.27,.88),vec3(1.32,-.16,.72),.011,.004),cn(w,vec3(.3,-.36,.86),vec3(1.28,-.42,.7),.011,.004));
  r=gan(r,ria,6.);
  return r;
}
vec3 phap(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float nh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
vec2 SAO;
float sao(vec2 u){
  vec2 c=u-SAO;float r=length(c),a=atan(c.y,c.x)+G.w*.12;
  float t=pow(abs(sin(a*7.)),14.)*exp(-r*3.2)+pow(abs(sin(a*4.5+1.)),24.)*exp(-r*2.);
  float n=exp(-abs(c.y)*70.)*exp(-abs(c.x)*.9)*1.3;
  return (t*1.1+n+exp(-r*r*38.)*2.2+exp(-r*4.5)*.45)*E.w;
}
void main(){
  vec2 u=(gl_FragCoord.xy*2.-R)/R.y;
  MAT=mix(vec3(.4,.07,.6),vec3(.47,.2,.62),X);BK=mix(.265,.205,X);SAO=mix(vec2(-.7,.1),vec2(-.7,.5),X);
  vec3 ro=mix(vec3(0.,-.1,5.2),vec3(-.1,-.2,2.05),X),rd=normalize(vec3(u*mix(.318,.8,X),-1.));
  float sg=sao(u);
  vec3 col=mix(vec3(.15,.35,.62),vec3(.035,.1,.22),smoothstep(0.,1.15,length(u-vec2(-.15,.15))))+sg;
  float t=mix(3.6,.35,X),m=0.;
  for(int i=0;i<64;i++){vec2 h=map(ro+rd*t);if(h.x<.0025){m=h.y;break;}t+=h.x*.82;if(t>7.)break;if(i==63&&h.x<.03)m=h.y;}
  if(m>0.){
    vec3 p=ro+rd*t,n=phap(p),q=dau(p),s=vec3(sqrt(q.x*q.x+.0012),q.yz),c;
    float bong=0.,g0=q.x>0.?1.:-1.;
    if(m<1.5){
      float soi=nh(vec2(atan(q.x,q.z)*26.,q.y*9.+q.x*3.));
      c=vec3(.98,.945,.9)*(.95+.07*soi);
      float den=1.-smoothstep(.5,.58,length((q.xy-vec2(.74,.92))*vec2(1.,.9))+.07*soi);
      c=mix(c,vec3(.13,.13,.17),den);
      c=mix(c,vec3(.25,.25,.3),smoothstep(.55,.7,p.x-.25*(p.y+1.4)+.06*soi)*step(p.y,-1.02));
      if(q.y>.5)c=mix(c,mix(vec3(.98,.62,.66),vec3(.42,.3,.34),den),1.-smoothstep(.03,.09,taiTrong(s)));
      c=mix(c,vec3(1.,.6,.63),.55*exp(-dot(s.xy-vec2(.68,-.24),s.xy-vec2(.68,-.24))*26.)*step(0.,q.z));
      if(E.y>.02&&q.z>.3)c=mix(c,vec3(.36,.07,.1),1.-smoothstep(.012,.035,mieng(q)));
      float dong=1.-smoothstep(.1,.35,E.y);
      if(q.z>.6&&dong>0.){float x=s.x,y=-.385-.055*sin(3.1416*min(x/.2,1.));
        float k=min(max(abs(q.y-y),(x-.2)),max(x,max(q.y+.2,-.39-q.y)));
        c=mix(c,vec3(.3,.18,.17),dong*(1.-smoothstep(.008,.022,k)));}
      if(X>.01&&q.z>.5){float vh=length((q.xy-vec2(-.05,-.29))*vec2(1.,.62));c=mix(c,vec3(.95,.5,.55),.85*X*(1.-smoothstep(.04,.12,vh+.03*soi)));
        c=mix(c,vec3(.45,.16,.2),X*(1.-smoothstep(.006,.02,abs(q.x)))*step(q.y,-.2)*step(-.46,q.y));}
      vec3 v=s-MAT;
      c*=1.-X*.42*(1.-smoothstep(.2,.36,length(v*vec3(.8,1.,.8)+vec3(0.,.07,0.))))*vec3(.8,1.,.95);
      c=mix(c,vec3(.24,.15,.15),(1.-smoothstep(.018,.034,abs(mi(v))))*step(length(v),BK*(1.+.12*X*g0)+.035-.008*X)*step(0.,v.z)*max(X,1.-smoothstep(.17,.22,E.x)));
    }else if(m<2.5){
      vec3 v=normalize(s-MAT);v.x*=g0;
      vec3 g=normalize(vec3(G.x+g0*G.z,G.y+g0*G.z*.25,1.));
      float a=acos(clamp(dot(v,g),-1.,1.));
      c=vec3(.97,.97,.95);
      c=mix(c,mix(mix(vec3(.45,.72,.95),vec3(.1,.3,.62),smoothstep(.3,.8,a)),vec3(.3,.17,.1),X),1.-smoothstep(.74+.1*X,.8+.1*X,a));
      c=mix(c,vec3(.02,.03,.07),1.-smoothstep(.45+.22*X,.52+.22*X,a));
      bong=1.-smoothstep(.13,.19,length(v.xy-vec2(-.28,.36)));
      bong+=.6*(1.-smoothstep(.05,.1,length(v.xy-vec2(.26,-.2))));
    }else if(m<3.5){c=vec3(.96,.5,.55);vec2 lm=s.xy-vec2(.07,-.205);lm=vec2(lm.x*.8+lm.y*.6,lm.y*.8-lm.x*.6)*vec2(.62,1.7);c=mix(c,vec3(.3,.08,.11),X*(1.-smoothstep(.02,.042,length(lm))));c=mix(c,vec3(.55,.2,.27),.7*X*(1.-smoothstep(.006,.02,s.x-.02))*step(q.y,-.17));}
    else if(m<5.5){c=mix(mix(vec3(.96,.42,.52),vec3(.88,.33,.45),X),vec3(.72,.2,.33),(1.-smoothstep(.006,.03,abs(q.x)))*.8);}
    else c=vec3(.93,.94,.98);
    vec3 l=normalize(vec3(.45,.75,.7)),h=normalize(l-rd);
    RIA=0.;
    float ao=clamp(.45+.55*map(p+n*.16).x/.16,0.,1.);
    float df=clamp(dot(n,l)*.6+.4,0.,1.),fr=pow(1.-max(dot(n,-rd),0.),3.);
    vec3 as=(vec3(1.06,1.,.93)*df*.95+vec3(.2,.27,.42)*(.6+.4*n.y))*ao;
    as+=E.w*vec3(.95,.97,1.)*pow(max(dot(n,normalize(vec3(-.95,.15,.05))),0.),1.6)*1.1;
    col=c*as+fr*vec3(.25,.35,.55)*.6*ao;
    float bs=m>1.5&&m<5.5?.55:.06;
    col+=bs*pow(max(dot(n,h),0.),m<2.5&&m>1.5?90.:38.)+bong*.9;
    col+=sg*mix(.12,.05,X);
  }
  col+=K.z*(.55+.6*exp(-dot(u-SAO,u-SAO)));
  gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.92)),1.);
}`;

  let cv, gl, vi, san = false, hong = false, chay = 0, truoc = 0, lucNgo = -1e9, lucLoe = -1e9, ro = false, chuot = null, quanSat, thay = true, cham = 0, dem = 0, mocDem = 0;
  // Mỗi trị số có đích và chạy tới đích như lò xo: [hiện tại, vận tốc]
  const v = { meme: [0, 0], mi: [.13, 0], mieng: [0, 0], luoi: [0, 0], sang: [0, 0], ngang: [0, 0], doc: [0, 0], nghieng: [0, 0], nx: [0, 0], ny: [0, 0], le: [0, 0], tai: [0, 0], choi: [0, 0] };
  const itDong = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function dung() {
    if (san || hong) return san;
    cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true");
    gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) { hong = true; return false; }
    const ct = gl.createProgram();
    for (const [loai, ma] of [[gl.VERTEX_SHADER, DINH], [gl.FRAGMENT_SHADER, HINH]]) { const s = gl.createShader(loai); gl.shaderSource(s, ma); gl.compileShader(s); gl.attachShader(ct, s); }
    gl.linkProgram(ct);
    if (!gl.getProgramParameter(ct, gl.LINK_STATUS)) { console.warn("Mèo 3D:", gl.getShaderInfoLog(gl.getAttachedShaders(ct)[1])); hong = true; return false; }
    gl.useProgram(ct);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(ct, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    vi = {}; for (const k of "RMEGKX") vi[k] = gl.getUniformLocation(ct, k);
    // Mất kết nối đồ họa: quay về hình vẽ
    cv.addEventListener("webglcontextlost", () => { hong = true; san = false; const o = cv.parentNode; if (o) o.replaceWith(W.linhVat()); });
    addEventListener("pointermove", e => { if (e.pointerType !== "touch") { chuot = [e.clientX, e.clientY]; danhThuc(); } }, { passive: true });
    if ("IntersectionObserver" in window) quanSat = new IntersectionObserver(d => { thay = d[d.length - 1].isIntersecting; danhThuc(); });
    return san = true;
  }

  function danhThuc() { if (!chay && san && thay && cv.isConnected) { truoc = mocDem = 0; chay = requestAnimationFrame(khung); } }
  const loXo = (x, dich, cung, ham, dt) => { x[1] += ((dich - x[0]) * cung - x[1] * ham) * dt; x[0] += x[1] * dt; };

  function khung(luc) {
    chay = 0;
    if (!cv.isConnected || !thay) return;
    const dt = Math.min(.04, truoc ? (luc - truoc) / 1000 : .016), t = luc / 1000, k = (luc - lucNgo) / 1000, kl = (luc - lucLoe) / 1000, yen = itDong();
    if (truoc && luc - truoc > 250) mocDem = 0; // vừa quay lại từ thẻ khác, không phải máy yếu
    truoc = luc;
    const giat = k >= 0 && k < .22, ngo = k >= .22 && k < 3.2, chop1 = !ngo && !giat && kl >= 0 && kl < 1.3, loe = k >= .75 && k < 3.2 || chop1;
    let nx = 0, ny = 0;
    if (chuot && !yen) { const b = cv.getBoundingClientRect(), x = chuot[0] - b.left - b.width / 2, y = chuot[1] - b.top - b.height / 2, d = Math.hypot(x, y) + b.width * .4 + 1; nx = x / d; ny = -y / d; }
    else if (!yen) { nx = Math.sin(t * .5) * Math.sin(t * .23) * .5; ny = Math.sin(t * .31) * .15; }
    const chop = !yen && !ngo && (t % 4.3 < .13 || (t + 1.7) % 9.1 < .12);
    const dat = (ten, dich, cung, ham) => { if (yen) { v[ten][0] = dich; v[ten][1] = 0; } else loXo(v[ten], dich, cung, ham, dt); };
    const lac = ngo && !yen ? Math.sin(t * 6.5) : 0;
    dat("meme", ngo ? 1 + .03 * lac : 0, ngo ? 170 : 120, ngo ? 17 : 20);
    dat("mi", ngo ? .1 : chop ? -.3 : (giat || ro || chop1 ? .24 : .13) + .1 * Math.max(0, ny), chop ? 900 : 260, chop ? 55 : 26);
    dat("mieng", ngo ? 1 : 0, 220, 16);
    dat("luoi", ngo && k > .32 ? 1 : 0, 190, 11);
    dat("sang", loe ? 1 + .12 * Math.sin(t * 5) : 0, loe ? 160 : 40, loe ? 13 : 12);
    dat("choi", k >= .75 && k < .85 && !yen ? 1.1 : chop1 && kl < .08 && !yen ? .3 : 0, 420, 34);
    dat("ngang", ngo ? -.1 : nx * .55, 60, 13);
    dat("doc", ngo ? .05 : giat ? -.1 : -ny * .34, 70, 13);
    dat("nghieng", ngo ? -.17 + .035 * lac : chop1 ? .16 : ro ? .09 : 0, 80, 11);
    dat("nx", ngo ? .1 : nx * .55, 120, 20); dat("ny", ngo ? .43 : ny * .55, 120, 20);
    dat("le", ngo ? .18 : 0, 120, 14);
    dat("tai", giat ? 1.6 : ngo ? -.9 : ro || chop1 ? .8 : 0, 200, 15);
    ve(t, yen ? 0 : Math.sin(t * 1.9) * .018);
    // Đứng yên (người dùng chọn giảm chuyển động) thì vẽ một khung rồi nghỉ
    if (!yen || k < 3.3 || kl < 1.4) chay = requestAnimationFrame(khung);
  }

  function ve(t, tho) {
    const b0 = performance.now(), rong = cv.clientWidth || 80, px = Math.round(Math.min(rong * Math.max(1.5, Math.min(devicePixelRatio || 1, 2)), cham > 1 ? 150 : cham ? 240 : 420));
    if (cv.width !== px) { cv.width = cv.height = px; gl.viewport(0, 0, px, px); }
    const [a, b, c] = [v.ngang[0], v.doc[0], v.nghieng[0]], ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    // Xoay ngược điểm về hệ của cái đầu: Rz * Rx * Ry, ghi theo cột
    gl.uniformMatrix3fv(vi.M, false, [cc * ca + sc * sb * sa, -sc * ca + cc * sb * sa, cb * sa, sc * cb, cc * cb, -sb, -cc * sa + sc * sb * ca, sc * sa + cc * sb * ca, cb * ca]);
    gl.uniform2f(vi.R, px, px);
    gl.uniform4f(vi.E, v.mi[0], Math.max(0, v.mieng[0]), Math.max(0, v.luoi[0]), Math.max(0, v.sang[0]));
    gl.uniform4f(vi.G, v.nx[0], v.ny[0], v.le[0], t % 1000);
    gl.uniform3f(vi.K, v.tai[0], tho, Math.max(0, v.choi[0]));
    gl.uniform1f(vi.X, Math.min(1.08, Math.max(0, v.meme[0])));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    doCham(b0);
  }
  // Máy yếu: khung hình thưa thì giảm độ nét, không để trang bị giật
  function doCham(luc) {
    if (!mocDem || luc - mocDem > 4000) { mocDem = luc; dem = 0; return; }
    if (++dem < 40) return;
    const tb = (luc - mocDem) / dem; dem = 0; mocDem = 0;
    if (tb > 40 && cham < 2) cham++;
  }

  // Trả về ô chứa mèo. Cả trang chỉ có một con mèo, chuyển trang thì nó dời sang ô mới.
  W.meo3D = function () {
    if (!dung()) return W.linhVat();
    const o = W.h("span", { class: "linh-vat meo-3d" }, cv);
    ro = false; thay = true;
    if (quanSat) { quanSat.disconnect(); quanSat.observe(cv); }
    requestAnimationFrame(danhThuc);
    return o;
  };
  W.meo3D.ngo = function () { lucNgo = performance.now(); danhThuc(); return san && !itDong(); };
  // Lóe sáng ngắn, mắt mở to: dùng khi bấm số ở trang nhập môn
  W.meo3D.loe = function () { lucLoe = performance.now(); danhThuc(); };
  W.meo3D.ra = x => { ro = x; danhThuc(); };
  // Dùng khi kiểm tra
  W.meo3D.thu = { v, ve: gt => { for (const k in gt) v[k][0] = gt[k]; ve(3, 0); return cv; },  trangThai: () => ({ san, hong, cham, px: cv && cv.width }) };
})();
