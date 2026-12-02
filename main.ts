import{readdirSync as rd,readFileSync as rf,writeFileSync as wf,mkdirSync as md}from'node:fs'
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env
const u='#VALUE!',n='#NAME?',f='#N/A',m='#NUM!',g='#DIV/0!',h='#REF!'
let AT,CI
const E=c=>{throw c}
const Z=v=>(v?.e||Array.isArray(v))&&E(v.e||u)
const IE=v=>v?.e!==undefined
const F=x=>isFinite(x)?x:E(m)
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const T=(v,q)=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(Z(v),(q=v.match(R))?q[2]?q[1]/100:+q[1]:E(u))
const X=v=>typeof v=='string'?v:v==null?'':(Z(v),v===true?'TRUE':v===false?'FALSE':''+ +v.toPrecision(15))
const B=v=>typeof v=='boolean'?v:v==null?0:typeof v=='number'?!!v:(Z(v),{TRUE:1,FALSE:0}[v.toUpperCase()]??E(u))
const ZB=v=>typeof v=='number'?0:typeof v=='string'?'':false
const RK=v=>typeof v=='number'?0:typeof v=='string'?1:2
const O=(a,b)=>{a??=ZB(b);b??=ZB(a);let r=RK(a)-RK(b);if(r)return r<0?-1:1;if(RK(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const ST=(a,b)=>a!=null&&!IE(a)&&!IE(b)&&RK(a)==RK(b)
const LK=(v,q,t)=>{let f=-1,i=0;for(let x of G(q)){if(ST(x,v)){let o=O(x,v);if(t?o*t<=0:!o){if(!t)return i;f=i}else if(t)break}i++}return f}
const V=(c,r)=>Z(Y(c,r))||Y(c,r)
const L=v=>Array.isArray(v)?(v[0]-v[2]||v[1]-v[3]?E(u):V(v[0],v[1])):Z(v)||v
const G=q=>{let o=[],r,c;for(r=q[1];r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(Y(c,r));return o}
const PW=(x,y,p)=>(x=T(x),y=T(y),!x?(y?y<0?E(g):0:E(m)):(p=x**y,p!=p?E(m):F(p)))
const DV=(x,y)=>(x=T(x),y=T(y),y==0?E(g):F(x/y))
const QP=(o,a,b,r)=>(Z(a)||Z(b),r=O(a,b),o.includes(r<0?'<':r>0?'>':'='))
const NM=A=>A.flatMap((t,v)=>(v=t(),Array.isArray(v)?G(v).filter(x=>!Z(x)&&typeof x=='number'):[T(v)]))
const SM=x=>x.reduce((a,b)=>a+b,0)
const CNT=(A,l,h)=>A.length>=l&&A.length<=h
const SC=t=>Math.trunc(T(L(t())))
const RG=(t,q)=>(q=t(),Array.isArray(q)?q:E(u))
const SIDE=(A,l,t,q)=>(CNT(A,1,2)?0:E(u),t=X(L(A[0]())),q=A[1]?SC(A[1]):1,q<0?E(u):l?t.slice(0,q):q==0?'':t.slice(-q))
const PART=(A,q,v)=>(A[1]?E(u):0,v=SC(A[0]),v<61||v>2958465?E(m):+new Date((v-25569)*864e5).toJSON().split(/[-T]/)[q])
const J={SUM:A=>F(SM(NM(A))),AVERAGE:(A,x)=>(x=NM(A),F(SM(x)/(x.length||E(g)))),MIN:(A,x)=>(x=NM(A),x.length?Math.min(...x):0),MAX:(A,x)=>(x=NM(A),x.length?Math.max(...x):0),COUNT:A=>A.reduce((c,t)=>{let v;try{v=t()}catch{return c}if(Array.isArray(v))return c+G(v).filter(x=>typeof x=='number').length;try{return c+(typeof v=='string'?(T(v),1):v!=null&&typeof v!='object')}catch{return c}},0),IF:A=>(CNT(A,2,3)?0:E(u),B(L(A[0]()))?L(A[1]()):A[2]?L(A[2]()):false),VLOOKUP:(A,v,q,c,a,k)=>(CNT(A,3,4)?0:E(u),v=L(A[0]()),v==null?E(f):0,q=RG(A[1]),c=SC(A[2]),a=A[3]?B(L(A[3]())):true,c<1?E(u):0,c>q[2]-q[0]+1?E(h):0,k=LK(v,q.with(2,q[0]),a?1:0),k<0?E(f):Y(q[0]+c-1,q[1]+k)),INDEX:(A,q,r,c)=>(CNT(A,2,3)?0:E(u),q=RG(A[0]),r=SC(A[1]),c=1,A[2]?c=SC(A[2]):q[1]==q[3]&&q[2]>q[0]?(c=r,r=1):0,r<1||c<1?E(u):0,r>q[3]-q[1]+1||c>q[2]-q[0]+1?E(h):Y(q[0]+c-1,q[1]+r-1)),MATCH:(A,v,q,t,k)=>(CNT(A,2,3)?0:E(u),v=L(A[0]()),v==null?E(f):0,q=RG(A[1]),t=A[2]?Math.sign(SC(A[2])):1,q[1]-q[3]&&q[0]-q[2]?E(f):0,k=LK(v,q,t),k<0?E(f):k+1),CONCAT:A=>A.map((t,v)=>(v=t(),Array.isArray(v)?G(v).map(X).join(''):X(v))).join(''),LEFT:A=>SIDE(A,1),RIGHT:A=>SIDE(A,0),LEN:A=>(A[1]?E(u):0,X(L(A[0]())).length),DATE:(A,a,s)=>(A.length!=3?E(u):0,a=A.map(SC),a[0]<1900||a[0]>9999?E(m):0,s=Date.UTC(a[0],a[1]-1,a[2])/864e5+25569|0,s<61||s>2958465?E(m):s),YEAR:A=>PART(A,0),MONTH:A=>PART(A,1),DAY:A=>PART(A,2)}
const K={v:V,t:T,x:X,w:PW,d:DV,q:QP,f:J,F}
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const TK=s=>{let o=[],a=0,q,k;RE.lastIndex=0;while(a<s.length&&s.slice(a).trim()){if(!(q=RE.exec(s)))E(0);a=RE.lastIndex;for(k=1;!q[k];k++);o.push(['nsrwo'[k-1],k<2?+q[k]:k<3?q[k].slice(1,-1).replaceAll('""','"'):k<4?q[k].replaceAll('$',''):k<5?q[k].toUpperCase():q[k]])}return o}
const CF=s=>[s.charCodeAt()-64,+s.slice(1)]
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
const CO=src=>{
const ts=TK(src)
let i=0
const deps=[]
const NT='(()=>{throw"'+n+'"})()'
const isOp=v=>ts[i]?.[0]=='o'&&ts[i][1]==v
const ex=v=>(isOp(v)?0:E(0),i++)
const arg=(s,t)=>([s,t]=E(0),t?'()=>['+t+']':'()=>('+s+')')
const primary=()=>{
let t=ts[i++]
if(t==null)E(0)
if(t[0]=='n')return[''+t[1],null]
if(t[0]=='s')return[JSON.stringify(t[1]),null]
if(t[0]=='r'){
let[a,b]=t[1].split(':'),A=CF(a),Q=b==null?A:CF(b),q=[Math.min(A[0],Q[0]),Math.min(A[1],Q[1]),Math.max(A[0],Q[0]),Math.max(A[1],Q[1])]
deps.push(q)
return[b==null?'K.v('+A[0]+','+A[1]+')':'['+q+']',q]
}
if(t[0]=='w'){
if(isOp('(')){
i++
let a=[]
if(!isOp(')'))do a.push(arg());while(isOp(',')&&i++)
ex(')')
return[J[t[1]]?'K.f.'+t[1]+'(['+a+'])':NT,null]
}
return[t[1]=='TRUE'?'true':t[1]=='FALSE'?'false':NT,null]
}
if(t[0]=='o'&&t[1]=='('){let r=E(0);ex(')');return r}
E(0)
}
function E(p){
let s,t
if(isOp('-')||isOp('+')){let o=ts[i++][1];[s]=E(6);s=o=='-'?'-K.t('+s+')':s;t=null}
else[s,t]=primary()
while(isOp('%')){i++;s='K.t('+s+')/100';t=null}
while(ts[i]?.[0]=='o'&&PR[ts[i][1]]>=p){let o=ts[i++][1],[r]=E(PR[o]+1);s=o=='^'?'K.w('+s+','+r+')':o=='&'?'K.x('+s+')+K.x('+r+')':o=='/'?'K.d('+s+','+r+')':'+-*'.includes(o)?'K.F(K.t('+s+')'+o+'K.t('+r+'))':'K.q("'+o+'",'+s+','+r+')';t=null}
return[s,t]
}
let[code]=E(0)
ts[i]!=null&&E(0)
return[Function('K','return '+code),deps]
}
const CT=c=>c[0]=="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c)
const FV=v=>v?.e??(v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v)
function Y(c,r){
let x=AT[r*32+c]
if(!x)return null
if(!x.f)return x.v
if(CI[r*32+c])return{e:'#CIRC!'}
if(x.v!==x.v){
try{x.v=x.g(K)}catch(e){x.v={e:typeof e=='string'?e:u}}
x.v=x.v==null?0:Array.isArray(x.v)?{e:u}:x.v
}
return x.v
}
const EW=text=>{
AT={}
let out=[]
for(let line of text.split('\n')){
if(!line)continue
let[a,b]=line.split('\t'),c=a.charCodeAt()-64,r=+a.slice(1),f=b[0]=='='
let g=null,d=[]
if(f){try{[g,d]=CO(b.slice(1))}catch{g=()=>{E(n)}}out.push([a,c,r])}
AT[r*32+c]={c,r,f,g,d,v:f?NaN:CT(b)}
}
let F2=Object.values(AT).filter(x=>x.f)
let D={}
for(let x of F2){let s=[];for(let q of x.d)for(let y of F2)!(y.c<q[0]||y.c>q[2]||y.r<q[1]||y.r>q[3])&&s.push(y.r*32+y.c);D[x.r*32+x.c]=s}
const reach=(a,x=a,s=new Set([a]))=>D[x].some(d=>d==a||!s.has(d)&&s.add(d)&&reach(a,d,s))
CI={}
F2.forEach(x=>{let k=x.r*32+x.c;reach(k)&&(CI[k]=1)})
return out.map(([a,b,d])=>[a,FV(Y(b,d))])
}
rd(IN).forEach(id=>{let o=EW(rf(IN+'/'+id+'/workbook.txt','utf8')),p=OU+'/'+id;md(p,{recursive:true});wf(p+'/values.txt',o.map(x=>x.join('\t')).join('\n')+'\n')})
