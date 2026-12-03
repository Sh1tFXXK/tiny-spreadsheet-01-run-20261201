import{mkdirSync as J,readdirSync as K,readFileSync as L,writeFileSync as Z}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const E=x=>{throw x},FI=v=>isFinite(v)?v:E(N)
const V='#VALUE!',D='#DIV/0!',N='#NUM!',A='#N/A',R='#REF!',G='#NAME?',EP=Date.UTC(1899,11,30)
let T,P,CM,m
const NR=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/
const TN=v=>v==null?0:typeof v==='number'?v:typeof v==='boolean'?v?1:0:(m=NR.exec(v.trim()))?+m[1]/(m[2]?100:1):E(V)
const TS=v=>v==null?'':typeof v==='string'?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15))
const TB=v=>typeof v==='boolean'?v:typeof v==='number'?v!==0:v==null?false:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E(V)
const BL=(v,t)=>v==null?(t==='number'?0:t==='string'?'':false):v
const CP=(a,b)=>{a=BL(a,typeof b);b=BL(b,typeof a);const x=typeof a,y=typeof b;if(x!==y)return x==='number'?-1:y==='number'?1:x==='string'?-1:1;if(x==='string'){a=a.toLowerCase();b=b.toLowerCase()}if(x==='boolean')return a===b?0:a?1:-1;return a<b?-1:a>b?1:0}
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?\d+(?::\$?[A-Za-z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const RF=q=>[q.charCodeAt(0)-64,+q.slice(1)]
function TK(x){const t=[];RX.lastIndex=0;let q;while(q=RX.exec(x)){if(q[1])t.push([0,+q[1]]);else if(q[2])t.push([1,q[2].slice(1,-1).replaceAll('""','"')]);else if(q[3]){const p=q[3].replaceAll('$','').toUpperCase().split(':'),u=RF(p[0]),w=p[1]?RF(p[1]):u;t.push([p[1]?3:2,p[1]?[Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]:u])}else if(q[4])t.push([4,q[4].toUpperCase()]);else t.push([5,q[5]])}return t}
function pr(bp){let l=pre();for(;;){const t=T[P];if(!t||t[0]!==5)break;if(t[1]==='%'){if(bp>6)break;P++;l=[6,l];continue}const b=t[1]==='^'?5:'*/'.includes(t[1])?4:'+-'.includes(t[1])?3:t[1]==='&'?2:'=<><><=>='.includes(t[1])?1:0;if(!b||b<bp)break;P++;l=[0,t[1],l,pr(b+1)]}return l}
function pre(){const t=T[P++];if(t[0]<4)return[t[0]<2?4:t[0],t[1]];if(t[0]===4){const w=t[1];if(w==='TRUE'||w==='FALSE')return[4,w==='TRUE'];if(T[P]?.[0]===5&&T[P][1]==='('){P++;const a=[];while(T[P][1]!==')')a.push(pr(0)),T[P][1]===','?P++:0;P++;return[1,w,a]}return[5,w]}if(t[1]==='('){const e=pr(0);return P++,e}return[7,t[1],pr(6)]}
const VL=(c,r)=>{const x=CM.get(r*32+c);if(!x)return null;if(x.c)E('#CIRC!');if('e'in x)E(x.e);if('v'in x)return x.v;try{return x.v=ev(x.a)}catch(e){throw x.e=e}}
const RC=n=>n[0]===2?[n[1][0],n[1][1],n[1][0],n[1][1]]:n[0]===3?n[1]:0
const GI=a=>Math.trunc(TN(ev(a)))
const LK=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(typeof x!==typeof v)continue;const c=CP(x,v);if(!t){if(!c)return k}else if(t>0?c<=0:c>=0)f=k;else break}return f}
const LS=(q,h)=>{const l=[];for(let i=h?q[0]:q[1];i<=(h?q[2]:q[3]);i++){try{l.push(VL(h?i:q[0],h?q[1]:i))}catch(e){l.push({e})}}return l}
const part=(a,k)=>{if(a.length!==1)E(V);const n=GI(a[0]);if(n<61||n>2958465)E(N);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const side=(a,l)=>{if(a.length<1||a.length>2)E(V);const t=TS(ev(a[0]));const n=a[1]?GI(a[1]):1;if(n<0)E(V);return l?t.slice(0,n):t.slice(t.length-n)}
function agg(a,mo){let so=0,k=0,w;const U=v=>{so+=v;k++;if(mo>1)w=w===undefined?v:Math[mo<3?'min':'max'](w,v)};for(const x of a){const q=RC(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const v=VL(c,r);if(typeof v==='number')U(v)}}else U(TN(ev(x)))}return!mo?FI(so):mo===1?k?FI(so/k):E(D):k?w:0}
const FN={SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{let k=0;for(const x of a){const q=RC(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{k+=typeof VL(c,r)==='number'}catch{}}}else try{const v=ev(x);if(v!=null&&typeof v!=='string'||typeof v==='string'&&(TN(v),1))k++}catch{}}return k},
IF:a=>{if(a.length<2||a.length>3)E(V);const b=TB(ev(a[0]));return b?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)E(V);const v=ev(a[0]);if(v==null)E(A);const q=RC(a[1]);if(!q)E(V);const col=GI(a[2]);const ap=a.length===4?TB(ev(a[3])):true;if(col<1)E(V);if(col>q[2]-q[0]+1)E(R);const k=LK(v,LS([q[0],q[1],q[0],q[3]],0),ap?1:0);if(k<0)E(A);return VL(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)E(V);const q=RC(a[0]);if(!q)E(V);const h=q[3]-q[1]+1,w=q[2]-q[0]+1;let row=GI(a[1]),col=1;if(a.length===3)col=GI(a[2]);else if(h===1&&w>1){col=row;row=1}if(row<1||col<1)E(V);if(row>h||col>w)E(R);return VL(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(a.length<2||a.length>3)E(V);const v=ev(a[0]);if(v==null)E(A);const q=RC(a[1]);if(!q)E(V);let t=1;if(a.length===3)t=Math.sign(GI(a[2]));const h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(h>1&&w>1)E(A);const k=LK(v,LS(q,h===1),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)s+=TS(VL(c,r))}else s+=TS(ev(x))}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!==1)E(V);return TS(ev(a[0])).length},
DATE:a=>{if(a.length!==3)E(V);const y=GI(a[0]),mo=GI(a[1]),d=GI(a[2]);if(y<1900||y>9999)E(N);const s=(Date.UTC(y,mo-1,d)-EP)/864e5;if(s<61||s>2958465)E(N);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)}
function bin(n){const o=n[1],l=ev(n[2]),r=ev(n[3]);if(o==='&')return TS(l)+TS(r);if('=<><><=>='.includes(o)){const c=CP(l,r);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}const a=TN(l),b=TN(r);if(o==='^'){if(!a&&!b)E(N);if(!a&&b<0)E(D);return FI(a**b)}if(o==='/'){if(!b)E(D);return FI(a/b)}return FI(o==='+'?a+b:o==='-'?a-b:a*b)}
const ev=n=>{const k=n[0];if(k===4)return n[1];if(k===2)return VL(...n[1]);if(k===3)E(V);if(k===5)E(G);if(k===0)return bin(n);if(k===1){const f=FN[n[1]];return f?f(n[2]):E(G)}const v=ev(n[k===6?1:2]),x=TN(v);return k===6?x/100:n[1]==='+'?x:x===0?0:-x}
const WK=(n,f)=>{const k=n[0];if(k===2)f(...n[1]);else if(k===3){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)f(c,r)}else if(k<2){if(k)for(const a of n[2])WK(a,f);else{WK(n[2],f);WK(n[3],f)}}else if(k>5)WK(n[k===6?1:2],f)}
const CY=(k,t=k,s=new Set([k]))=>{for(const w of CM.get(k).d){if(w===t||!s.has(w)&&CY(w,t,s.add(w)))return 1}return 0}
const FM=v=>typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+(v||0)
function WB(text){CM=new Map();const order=[];for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t');const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={};if(s[0]==='='){T=TK(s.slice(1));P=0;x.a=pr(0);order.push([c,r,ref])}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);CM.set(r*32+c,x)}for(const[k,x]of CM)if(x.a){x.d=new Set;WK(x.a,(c,r)=>{if(CM.get(r*32+c)?.a)x.d.add(r*32+c)})}for(const[k,x]of CM)if(x.a&&CY(k))x.c=1;let o='';for(const[c,r,f]of order){let v;try{v=FM(VL(c,r))}catch(e){v=e}o+=f+'\t'+v+'\n'}return o}
for(const id of K(I)){J(O+'/'+id,{recursive:true});Z(O+'/'+id+'/values.txt',WB(L(I+'/'+id+'/workbook.txt','utf8')))}
