import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const K=i=>{throw i&&i.e?i:{e:E[i]}};
const X=v=>v!=null&&typeof v=='object';
const J=v=>X(v)?K(v):v;
const $=Math;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const M=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let ts,i,AT,FL;
const is=v=>ts[i]?.[0]==4&&ts[i][1]==v;
const tk=s=>{s=s.trim();let o=[],a=0,m,k;while(a<s.length){T.lastIndex=a;m=T.exec(s);if(!m)throw 0;a=T.lastIndex;k=0;while(!m[++k]);o.push([k-1,k==1?+m[1]:k==2?m[2].slice(1,-1).split('""').join('"'):k==4?m[4].toUpperCase():m[k]])}return o};
const cf=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const e=p=>{let a=is('-')||is('+')?[4,ts[i++][1],e(5)]:pm();while(is('%')){i++;a=[5,a]}while(ts[i]?.[0]==4){let j='(,)=<>&+-*/^'.indexOf(ts[i][1][0]),q=+'000111233445'[j];if(q<=p)break;a=[3,ts[i++][1],a,e(q)]}return a};
const pm=()=>{let t=ts[i++];t||K(1);if(t[0]<2)return t[1];if(t[0]==2){let p=t[1].replace(/\$/g,'').split(':'),a=cf(p[0]);if(!p[1])return[0,a[0],a[1]];let b=cf(p[1]);return[1,$.min(a[0],b[0]),$.min(a[1],b[1]),$.max(a[0],b[0]),$.max(a[1],b[1])]}if(t[0]==3){if(is('(')){i++;let a=[];if(!is(')'))do{a.push(e(0))}while(is(',')&&++i);if(!is(')'))throw 0;i++;return[2,t[1],a]}return{TRUE:!0,FALSE:!1}[t[1]]??[6,t[1]];}if(t[0]==4&&t[1]=='('){let x=e(0);if(!is(')'))throw 0;i++;return x}throw 0};
const pf=s=>{ts=tk(s);i=0;let t=e(0);ts[i]&&K(1);return t};
const N=v=>{if(typeof v!='string')return v==null?0:+v;let m=M.exec(v);if(!m)K(1);return+m[1]/(m[2]?100:1)};
const S=v=>v==null?'':X(v)?K(v):typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v!='string'?(v==null?!1:!!v):/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:K(1);
const G=v=>({number:0,string:1}[typeof v]??2);
const Q=(a,b)=>{a??=[0,'',!1][G(b)];b??=[0,'',!1][G(a)];let x=G(a),y=G(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}return(a>b)-(a<b)};
const F=v=>isFinite(v)?v:K(5);
const W=a=>$.trunc(N(ev(a)));
const R=x=>x[0]===1?x:x[0]===0?[1,x[1],x[2],x[1],x[2]]:null;
const V=(c,r)=>{let x=AT.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if('v'in x)return x.v;if(x.g)return{e:E[6]};x.g=1;try{x.v=ev(x.a)??0}catch(e){x.v=e.e?e:0}x.g=0;return x.v};
const C=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const U=a=>{let o=[];for(let x of a){let q=R(x);q?C(q).forEach(v=>{if(X(v))K(v);if(typeof v=='number')o.push(v)}):o.push(N(ev(x)))}return o};
const Z=a=>{let x=U(a);return[x.reduce((s,v)=>s+v,0),x.length]};
const Y=(a,f)=>{let x=U(a),m=x.length?x[0]:0;for(let v of x)m=f(m,v);return m};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||X(x)||G(x)-G(v))continue;let c=Q(x,v);if(t==0){if(c==0)return k}else if(t==1?c<=0:c>=0)f=k;else break}return f};
const D=(a,l)=>{let t=S(ev(a[0]));let m=a.length==2?W(a[1]):1;if(m<0)K(1);return l?t.slice(0,m):m?t.slice(-m):''};
const P=(a,k)=>{let m=W(a[0]);if(m<61||m>2958465)K(5);return+new Date((m-25569)*864e5).toISOString().slice(0,10).split('-')[k]};
const H={
SUM:a=>F(Z(a)[0]),
AVERAGE:a=>{let z=Z(a);return z[1]?F(z[0]/z[1]):K(0)},
MIN:a=>Y(a,$.min),
MAX:a=>Y(a,$.max),
COUNT:a=>{let n=0;for(let x of a){let q=R(x);if(q){for(let v of C(q))if(typeof v=='number')n++}else{try{let v=ev(x);if(v!=null){typeof v=='string'&&N(v);n++}}catch{}}}return n},
IF:a=>B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):!1,
VLOOKUP:a=>{let v=ev(a[0]),q=R(a[1]);if(v==null)K(4);if(!q)K(1);let c=W(a[2]),p=a.length==4?B(ev(a[3])):!0;if(c<1)K(1);if(c>q[3]-q[1]+1)K(2);let k=L(v,C([1,q[1],q[2],q[1],q[4]]),+p);return k<0?K(4):V(q[1]+c-1,q[2]+k)},
INDEX:a=>{let q=R(a[0]);if(!q)K(1);let r=W(a[1]),c=1;a.length==3?c=W(a[2]):q[2]==q[4]&&q[3]>q[1]&&(c=r,r=1);if(r<1||c<1)K(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)K(2);return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let v=ev(a[0]),q=R(a[1]);if(v==null)K(4);if(!q)K(1);let t=a.length==3?$.sign(W(a[2])):1;if(q[2]-q[4]&&q[1]-q[3])K(4);let k=L(v,C(q),t);return k<0?K(4):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=R(x);s+=(q?C(q):[ev(x)]).map(S).join('')}return s},
LEFT:a=>D(a,1),
RIGHT:a=>D(a,0),
LEN:a=>S(ev(a[0])).length,
DATE:a=>{let y=W(a[0]),m=W(a[1]),d=W(a[2]);if(y<1900||y>9999)K(5);let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!=s?K(5):s},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2),
};
const ev=n=>{
if(!n.map)return n;
let k=n[0];
if(k==0)return J(V(n[1],n[2]));
if(k%5==1)K(k==6?3:1);
if(k==4){let v=ev(n[2]);return n[1]=='+'?v:-N(v)}
if(k==5)return N(ev(n[1]))/100;
if(k==2){let f=H[n[1]];if(!f)K(3);return J(f(n[2]))}
let a=ev(n[2]);
if(/[+*/^-]/.test(n[1]))a=N(a);
return bo(n[1],a,ev(n[3]));
};
const bo=(o,a,b)=>{if(o=='&')return S(a)+S(b);if('=<>'.includes(o[0])){let c=Q(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}let y=N(b);if(o=='/')return y==0?K(0):F(a/y);if(o=='^'){a==0&&y<=0&&K(y?0:5);return F($.pow(a,y))}return F(o=='+'?a+y:o=='-'?a-y:a*y)};
const rf=(n,out)=>{if(!n.map)return;let k=n[0];if(k<2)out.push(n);else{let c=k==3?[n[2],n[3]]:k==2?n[2]:[n[k>4?1:2]];for(let x of c)rf(x,out)}};
const fm=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v??0);
const cv=c=>c[0]=="'"?c.slice(1):{TRUE:!0,FALSE:!1}[c]??(/^-?[\d.]+$/.test(c)?+c:c);
for(let id of fs.readdirSync(I)){
let wb=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
AT=new Map();
FL=[];
for(let l of wb.split('\n')){
let m=/^([A-Z])(\d+)\t/.exec(l);
if(!m)continue;
let c=m[1].charCodeAt(0)&31,r=+m[2],ct=l.slice(m[0].length),f=ct[0]=='=',cl={c,r,f,ref:m[1]+m[2]};
if(f){try{cl.a=pf(ct.slice(1))}catch{cl.a=[1]}}
else cl.v=cv(ct);
AT.set(r*32+c,cl);f&&FL.push(cl);
}
let dp=new Map();
for(let f of FL){
let ns=[];rf(f.a,ns);
let ds=new Set();
for(let n of ns){
if(n[0]==0){let x=AT.get(n[2]*32+n[1]);x?.f&&ds.add(x)}
else for(let g of FL)if(!(g.c<n[1]||g.c>n[3]||g.r<n[2]||g.r>n[4]))ds.add(g)
}
dp.set(f,ds);
}
for(let f of FL){
let sn=new Set(),st=[...dp.get(f)];
while(st.length){
let y=st.pop();
if(y==f){f.g=1;break}
if(!sn.has(y)){sn.add(y);st.push(...dp.get(y))}
}
}
fs.mkdirSync(O+'/'+id,{recursive:!0});
let out='';
for(let x of FL)out+=x.ref+'\t'+fm(V(x.c,x.r))+'\n';
fs.writeFileSync(O+'/'+id+'/values.txt',out);
}
