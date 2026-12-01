import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const V={e:'#VALUE!'},f=e=>{throw{e}},K=v=>v&&v.e,B=()=>f('#NUM!'),F=x=>isFinite(x)?x:B(),P=Date.UTC(1899,11,30),u=()=>f('#VALUE!'),H=()=>f('#N/A'),
TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Za-z_][A-Za-z0-9_.$]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,
NT=/^\s*([+-]?(?:\d*\.?\d+|\d+\.)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
tN=v=>typeof v!='string'?+v||0:(m=>m?+m[1]/(m[2]?100:1):u())(NT.exec(v)),
tT=v=>typeof v=='number'?''+ +v.toPrecision(15):typeof v=='string'?v:v===null?'':v?'TRUE':'FALSE',
tB=v=>{if(typeof v!='string')return !!v;return{TRUE:1,FALSE:0}[v.toUpperCase()]??u();},
rk=v=>v===+v?0:typeof v=='string'?1:2,
od=(a,b)=>{a=a===null?[0,'',false][rk(b)]:a;b=b===null?[0,'',false][rk(a)]:b;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);},
cF=s=>s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
const tk=s=>{const o=[];TR.lastIndex=0;let m;while((m=TR.exec(s))!==null){const[,A,B,C,D]=m;o.push(A!==undefined?{k:'l',v:+A}:B!==undefined?{k:'l',v:B.slice(1,-1).replace(/""/g,'"')}:C!==undefined?['w',C.toUpperCase()]:['o',D]);}return o;};
const ps=(s,rf)=>{const t=tk(s);let i=0;const O=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,rF=s=>{const m=/^([A-Z])([1-9]\d{0,2})$/.exec(s.replaceAll('$',''));return m?[m[1].charCodeAt(0)-64,+m[2]]:0;};
const e2=m=>{let l=un(),p;while((p=PR[t[i]?.[1]])!==undefined&&p>=m){const o=t[i++][1];l={k:'b',o,a:l,b:e2(p+1)};}return l;};
const un=()=>{if(O('-')||O('+'))return{k:'u',o:t[i++][1],a:un()};let a=pr();while(O('%')){i++;a={k:'p',a};}return a;};
const pr=()=>{const q=t[i++];if(q.k)return q;if(q[0]=='w'){if(O('(')){i++;const a=[];while(!O(')')){a.push(e2(1));if(!O(','))break;i++;}if(!O(')'))throw 0;i++;return{k:'f',n:q[1],a};}const p=rF(q[1]);if(p){const[c,r]=p;let n={k:'r',c1:c,r1:r,c2:c,r2:r};if(O(':')){i++;const w2=t[i++];if(!w2||w2[0]!='w')throw 0;const p2=rF(w2[1]);if(!p2)throw 0;const[c2,r2]=p2;n={k:'g',c1:c<c2?c:c2,r1:r<r2?r:r2,c2:c>c2?c:c2,r2:r>r2?r:r2};}rf.push(n);return n;}if(q[1]=='TRUE'||q[1]=='FALSE')return{k:'l',v:q[1]=='TRUE'};return{k:'w',v:q[1]};}if(q[0]=='o'&&q[1]=='('){const e=e2(1);if(!O(')'))throw 0;i++;return e;}throw 0;};
return e2(1);};
const pW=t=>{const o=[],R2=/^([A-Z]\d+)\t(.*)$/gm;let m;while((m=R2.exec(t))!==null)o.push({r:m[1],c:m[1].charCodeAt(0)-64,w:+m[1].slice(1),s:m[2],f:m[2][0]=='='});return o;};
const mk=cs=>{
const at={},fs=[];
for(const q of cs){let rf=[];if(q.f){try{q.t=ps(q.s.slice(1),rf);}catch{q.t={k:'l',v:V};rf=[];}}q.v=q.f?undefined:cF(q.s);q.rf=rf;if(q.f)fs.push(q);at[q.w*32+q.c]=q;}
for(const x of fs){const o=new Set();for(const q of x.rf)for(const y of fs)if(y.c>=q.c1&&y.c<=q.c2&&y.w>=q.r1&&y.w<=q.r2)o.add(y);x.d=o;}
for(const x of fs){const sn=new Set(),st=[...x.d];while(st.length){const y=st.pop();if(y===x){x.v={e:'#CIRC!'};break;}if(!sn.has(y)){sn.add(y);st.push(...y.d);}}}
const gt=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.v!==undefined)return K(x.v)?f(x.v.e):x.v;try{return x.v=ev(x.t)??0;}catch(e){x.v=K(e)?e:V;throw e;}},
cA=(q,s)=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){try{o.push(gt(c,r));}catch(e){if(s)o.push(K(e)?e:V);else throw e;}}return o;},
rc=n=>n.k=='r'||n.k=='g'?n:null,
isN=v=>typeof v=='number',
nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q)o.push(...cA(q).filter(isN));else o.push(tN(ev(x)));}return o;},
lk=(v,l,t)=>{let h=-1;for(const[k,x]of l.entries()){if(x?.e||v?.e||x===null||v===null||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)h=k;else break;}return h;},
wn=a=>Math.trunc(tN(ev(a))),
cn=(a,l,h)=>{if(a.length<l||a.length>h)u();},
sd=(a,l)=>{cn(a,1,2);const t=tT(ev(a[0])),n=a.length==2?wn(a[1]):1;if(n<0)u();return l?t.slice(0,n):n===0?'':t.slice(-n);},
pt=(a,k)=>{cn(a,1,1);const n=wn(a[0]);if(n<61||n>2958465)B();const d=new Date(P+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];},
mm=(a,s)=>{const x=nm(a);let m=x.length?x[0]:0;for(const v of x)if(s?v<m:v>m)m=v;return m;},
FN={
SUM:a=>F(nm(a).reduce((s,x)=>s+x,0)),
AVERAGE:a=>{const x=nm(a);return x.length?F(x.reduce((s,v)=>s+v,0)/x.length):f('#DIV/0!');},
MIN:a=>mm(a,1),
MAX:a=>mm(a,0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){n+=cA(q,1).filter(isN).length;continue;}let v;try{v=ev(x);}catch{continue;}if(typeof v=='string'){try{tN(v);n++;}catch{}}else if(v!==null)n++;}return n;},
IF:a=>{cn(a,2,3);const c=tB(ev(a[0]));if(c)return ev(a[1]);return a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{cn(a,3,4);const v=ev(a[0]);if(v===null)H();const q=rc(a[1]);if(!q)u();const c=wn(a[2]),p=a.length==4?tB(ev(a[3])):true;if(c<1)u();if(c>q.c2-q.c1+1)f('#REF!');const k=lk(v,cA({...q,c2:q.c1},1),p?1:0);if(k<0)H();return gt(q.c1+c-1,q.r1+k);},
INDEX:a=>{cn(a,2,3);const q=rc(a[0]);if(!q)u();let r=wn(a[1]),c=1;if(a.length==3)c=wn(a[2]);else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)u();if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)f('#REF!');return gt(q.c1+c-1,q.r1+r-1);},
MATCH:a=>{cn(a,2,3);const v=ev(a[0]);if(v===null)H();const q=rc(a[1]);if(!q)u();const t=a.length==3?Math.sign(wn(a[2])):1;if(q.r1!=q.r2&&q.c1!=q.c2)H();const k=lk(v,cA(q,1),t);return k<0?H():k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);if(q)s+=cA(q).map(tT).join('');else s+=tT(ev(x));}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{cn(a,1,1);return tT(ev(a[0])).length;},
DATE:a=>{cn(a,3,3);const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]);if(y<1900||y>9999)B();const M=y*12+(m-1),Y=Math.floor(M/12),t=new Date(P);t.setUTCFullYear(Y,M-Y*12,1);const s=(t-P)/864e5+(d-1);return s<61||s>2958465?B():F(s);},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
},
EV={
l:n=>n.v,
r:n=>gt(n.c1,n.r1),
g:u,
w:()=>f('#NAME?'),
u:n=>{const v=ev(n.a);return n.o=='+'?v:(x=>x===0?0:-x)(tN(v));},
p:n=>tN(ev(n.a))/100,
f:n=>{const q=FN[n.n];if(!q)f('#NAME?');return q(n.a);},
b:n=>{const o=n.o;if(o=='&'){const s=tT(ev(n.a));return s+tT(ev(n.b));}if(PR[o]==1){const a=ev(n.a),b=ev(n.b),q=od(a,b);return o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0;}const x=tN(ev(n.a)),y=tN(ev(n.b));if(o!='^'){if(o=='/'&&y===0)f('#DIV/0!');return F(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y);}if(x===0){if(y===0)B();if(y<0)f('#DIV/0!');}const p=x**y;if(isNaN(p))B();return F(p);},
},
ev=n=>EV[n.k](n);
return{v(r){const w=+r.slice(1),c=r.charCodeAt(0)-64;try{return gt(c,w);}catch(e){return K(e)?e:V;}}};}
for(const id of fs.readdirSync(I)){const cs=pW(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')),sh=mk(cs),L=[];for(const c of cs)if(c.f){const v=sh.v(c.r);L.push(c.r+'\t'+(K(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v));}fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',L.length?L.join('\n')+'\n':'');}
