// Starlink Mini Widget for iOS
// Version 1.3
// Created by Benjamin Arnulf
// Developed with ChatGPT
// Copyright © 2026 Benjamin Arnulf
// License: MIT (source code only; excludes embedded product imagery).
// Unofficial project, not affiliated with SpaceX or Starlink.

// Starlink Mini | Scriptable widget v1.3
// Read-only local telemetry. No account, API key, cloud or Shortcut.
// Run while connected to the Mini; allow Local Network access if requested.
// Widget parameter "1", "5", "10" or "30" overrides the saved interval in minutes.
// Advanced: name=Home;ip=192.168.100.1;refresh=5 (all fields optional).
// Widget parameter "demo" shows clearly labeled sample data.
// Actual throughput is traffic, not a speed test.
const PRODUCT_IMAGE = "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";
const DEFAULT_HOST = "192.168.100.1";
const REFRESH_OPTIONS = [1, 5, 10, 30];
const DEFAULT_REFRESH_MINUTES = 10;
// Only local IPv4 addresses are accepted; no hostname, port, URL or public IP.
function localIPv4(value){
  const ip=String(value ?? "").trim();
  if(!/^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){3}$/.test(ip))return null;
  const octets=ip.split(".").map(Number);
  if(octets.some(n=>n>255))return null;
  const [a,b]=octets;
  return (a===10 || (a===172&&b>=16&&b<=31) || (a===192&&b===168)
    || (a===100&&b>=64&&b<=127) || (a===169&&b===254)) ? ip : null;
}
function parseParameters(value){
  const input=String(value ?? "").trim();
  const result={host:DEFAULT_HOST,name:"",refresh:null,demo:input.toLowerCase()==="demo",invalidHost:false};
  if(!input || result.demo)return result;
  const simple=validRefresh(input);
  if(simple!==null){result.refresh=simple;return result;}
  for(const part of input.split(";")){
    const i=part.indexOf("=");
    if(i===-1)continue;
    const key=part.slice(0,i).trim().toLowerCase(), val=part.slice(i+1).trim();
    if(key==="name")result.name=val.replace(/[\u0000-\u001f\u007f]/g,"").slice(0,32);
    else if(key==="refresh")result.refresh=validRefresh(val);
    else if(key==="ip"){
      const host=localIPv4(val);
      result.invalidHost=host===null;
      if(host!==null)result.host=host;
    }
  }
  return result;
}
const WIDGET_PARAMETER=String(args.widgetParameter || (args.queryParameters || {}).widgetParameter || "").trim();
const PARAMETERS=parseParameters(WIDGET_PARAMETER);
const HOST=PARAMETERS.host;
const DEMO=PARAMETERS.demo;
const DISH_TITLE=PARAMETERS.name ? (/^starlink\b/i.test(PARAMETERS.name) ? PARAMETERS.name : "Starlink "+PARAMETERS.name).toUpperCase() : "STARLINK MINI";
const C = {bg:"#101114",white:"#F4F5F7",muted:"#969CA6",green:"#92E85B",amber:"#FFBD61",red:"#FF706D",line:"#30343B"};
const color = k => new Color(C[k] || k);
const fm = FileManager.local();
// Never share a last-seen timestamp between different named/routed terminals.
function cacheFilename(p){
  if(!p.name && p.host===DEFAULT_HOST)return "starlink-mini-snapshot-v1.json";
  // Encode name as UTF-16 hex so filenames remain safe even for malformed Unicode.
  const nameKey=Array.from({length:p.name.length},(_,i)=>p.name.charCodeAt(i).toString(16).padStart(4,"0")).join("");
  return "starlink-mini-snapshot-v1-"+p.host+"-"+nameKey+".json";
}
const cachePath=fm.joinPath(fm.documentsDirectory(),cacheFilename(PARAMETERS));
const settingsPath = fm.joinPath(fm.documentsDirectory(),"starlink-mini-settings-v1.json");
function validRefresh(value){
  if(typeof value !== "number" && typeof value !== "string") return null;
  const str=String(value).trim();
  return /^(1|5|10|30)$/.test(str) ? Number(str) : null;
}
function savedRefresh(){
  try {
    if(fm.fileExists(settingsPath)){
      const settings=JSON.parse(fm.readString(settingsPath));
      return validRefresh(settings.refreshMinutes) ?? DEFAULT_REFRESH_MINUTES;
    }
  } catch(e){ console.log("Refresh settings unavailable: "+e); }
  return DEFAULT_REFRESH_MINUTES;
}
let refreshMinutes=savedRefresh();
function effectiveRefresh(){
  return PARAMETERS.refresh ?? refreshMinutes;
}
async function chooseRefresh(){
  const menu=new Alert();
  menu.title="Starlink Mini v1.3";
  menu.message="Choose the default refresh interval. iOS controls actual widget update timing. Current default: "+refreshMinutes+" min."
    +(PARAMETERS.refresh!==null?" This widget overrides the default with "+PARAMETERS.refresh+" min. Edit its parameter to change the override.":"");
  for(const n of REFRESH_OPTIONS){
    menu.addAction(n+" minute"+(n===1?"":"s")+(n===refreshMinutes?" ✓":""));
  }
  menu.addCancelAction("Keep current setting");
  const selected=await menu.presentSheet();
  if(selected>=0 && selected<REFRESH_OPTIONS.length){
    const next=REFRESH_OPTIONS[selected];
    try{
      fm.writeString(settingsPath,JSON.stringify({refreshMinutes:next}));
      refreshMinutes=next;
    }catch(e){
      const error=new Alert();
      error.title="Unable to save preference";
      error.message="The current refresh interval was kept. Please try again.";
      error.addAction("OK");
      await error.presentAlert();
    }
  }
}


function readVar(b, p) {
  let n=0, factor=1;
  for(let i=0;i<10;i++){
    if(p.i>=b.length) throw Error("Truncated varint");
    const v=b[p.i++]; n+=(v&127)*factor;
    if(!(v&128)) return n;
    factor*=128;
  }
  throw Error("Invalid varint");
}
function fields(bytes){
  const b=Uint8Array.from(bytes), p={i:0}, result={};
  while(p.i<b.length){
    const tag=readVar(b,p), num=Math.floor(tag/8), wire=tag%8;
    if(!num) throw Error("Invalid protobuf tag");
    let v;
    if(wire===0) v=readVar(b,p);
    else if(wire===2){
      const len=readVar(b,p);
      if(len>b.length-p.i) throw Error("Truncated field");
      v=b.slice(p.i,p.i+len); p.i+=len;
    } else if(wire===5 || wire===1){
      const len=wire===5?4:8;
      if(p.i+len>b.length) throw Error("Truncated fixed field");
      v=new DataView(b.buffer,b.byteOffset+p.i,len);
      v=wire===5?v.getFloat32(0,true):v.getFloat64(0,true);
      p.i+=len;
    } else throw Error("Unsupported protobuf wire type "+wire);
    (result[num]||(result[num]=[])).push({wire,v});
  }
  return result;
}
function get(f,n,wire){const x=(f[n]||[]).find(a=>a.wire===wire);return x?x.v:null;}
function nested(f,n){const v=get(f,n,2);return v===null?null:fields(v);}
function unpackFloats(f,n){
  const out=[];
  for(const x of f[n]||[]){
    if(x.wire===5) out.push(x.v);
    else if(x.wire===2){
      const b=x.v; if(b.length%4) throw Error("Invalid float array");
      const view=new DataView(b.buffer,b.byteOffset,b.byteLength);
      for(let i=0;i<b.length;i+=4) out.push(view.getFloat32(i,true));
    }
  }
  return out;
}
function varint(n){const a=[];while(n>=128){a.push((n%128)|128);n=Math.floor(n/128);}a.push(n);return a;}
function requestFrame(tag){
  const p=[...varint(tag*8+2),0];
  return [0,0,0,0,p.length,...p];
}
function decodeEnvelope(bytes,responseTag){
  const b=Uint8Array.from(bytes); let p=0, msg=null, trailer=null;
  while(p<b.length){
    if(p+5>b.length) throw Error("Truncated gRPC frame");
    const flag=b[p], len=new DataView(b.buffer,b.byteOffset+p+1,4).getUint32(0,false);
    p+=5;
    if(len>b.length-p) throw Error("Truncated gRPC body");
    const part=b.slice(p,p+len);p+=len;
    if(flag===128) trailer=String.fromCharCode(...part);
    else if(flag===0){
      const f=fields(part), candidate=nested(f,responseTag);
      if(candidate!==null) msg=candidate;
    } else throw Error("Unsupported gRPC encoding");
  }
  if(trailer){
    const m=trailer.match(/grpc-status:\s*(\d+)/i);
    if(m&&m[1]!=="0") throw Error("gRPC status "+m[1]);
  }
  if(!msg) throw Error("No Starlink telemetry in response");
  return msg;
}
async function rpc(reqTag,resTag){
  const r=new Request("http://"+HOST+":9201/SpaceX.API.Device.Device/Handle");
  r.method="POST";r.timeoutInterval=5;
  r.headers={"Content-Type":"application/grpc-web+proto","Accept":"application/grpc-web+proto","X-Grpc-Web":"1","X-User-Agent":"grpc-web-javascript/0.1"};
  r.body=Data.fromBytes(requestFrame(reqTag));
  const data=await r.load();
  if(r.response && r.response.statusCode!==200) throw Error("HTTP "+r.response.statusCode);
  return decodeEnvelope(data.getBytes(),resTag);
}
const valid=(n,min=0,max=Infinity)=>typeof n==="number"&&Number.isFinite(n)&&n>=min&&n<=max?n:null;
function parseStatus(f){
  const state=nested(f,2), outage=nested(f,1014);
  if(!state && !nested(f,1) && get(f,1009,5)===null) throw Error("Dish payload not recognized");
  const ping=valid(get(f,1009,5),0.01,60000);
  const drop=valid(get(f,1003,5)??0,0,1);
  const cause=outage?get(outage,1,0):null;
  const reasons={1:"Booting",2:"Stowed",3:"Thermal issue",4:"No schedule",5:"No satellites",6:"Obstructed",7:"No downlink",8:"No pings",9:"Aligning",10:"Cable test",11:"Sleeping",12:"Moving"};
  let status="Reachable", tone="amber";
  if(outage!==null){status=reasons[cause]||"No link";tone="amber";}
  else if(drop===1){status="No link";tone="red";}
  else if(ping!==null){status="Online";tone="green";}
  return {status,tone,ping,down:valid(get(f,1007,5)??0),up:valid(get(f,1008,5)??0),uptime:state?valid(get(state,1,0)??0):null,power:null,at:Date.now()};
}
function parsePower(f){
  const samples=unpackFloats(f,1010), current=valid(get(f,1,0),1);
  if(current===null||!samples.length||!Number.isInteger(current))return null;
  // History is a ring: newest complete sample is (current-1) modulo length.
  return valid(samples[(current-1)%samples.length],0.1,1000);
}
function cachedTime(){
  try{if(fm.fileExists(cachePath)){const n=JSON.parse(fm.readString(cachePath));return valid(n.at,1,Date.now());}}catch(e){}
  return null;
}
async function snapshot(){
  if(PARAMETERS.invalidHost)return{status:"Invalid IP",tone:"red",at:null,lastSeen:null,invalidHost:true};
  if(DEMO)return{status:"Online",tone:"green",ping:32,down:18400000,up:2300000,power:26,uptime:7380,at:Date.now(),demo:true};
  try{
    const [s,h]=await Promise.all([rpc(1004,2004),rpc(1007,2006).catch(e=>{console.log("Power unavailable: "+e);return null;})]);
    const result=parseStatus(s);
    if(h)try{result.power=parsePower(h);}catch(e){console.log("Power decode: "+e);}
    try{fm.writeString(cachePath,JSON.stringify({at:result.at}));}catch(e){}
    return result;
  }catch(e){console.log("Starlink unreachable: "+e);return{status:"Not reachable",tone:"muted",at:null,lastSeen:cachedTime(),error:String(e)};}
}
function stamp(n){
  if(!n)return "Never";
  const d=new DateFormatter();d.dateFormat="MMM d, HH:mm";return d.string(new Date(n));
}
function duration(s){
  if(s===null||s===undefined)return null;
  const m=Math.floor(s/60),h=Math.floor(m/60),d=Math.floor(h/24);
  return d?d+"d "+h%24+"h":h?h+"h "+m%60+"m":m+"m";
}
function mbps(n){return n==null?"--":(n/1e6>=100?Math.round(n/1e6).toString():(n/1e6).toFixed(1));}
function number(n){return n==null?"--":Math.round(n).toString();}
function txt(parent,value,size,weight="regular",tone="white"){
  const t=parent.addText(String(value));t.font=weight==="medium"?Font.mediumSystemFont(size):weight==="semibold"?Font.semiboldSystemFont(size):Font.systemFont(size);
  t.textColor=color(tone);t.lineLimit=1;t.minimumScaleFactor=0.65;return t;
}
function glyph(parent,name,tone,size){
  const img=parent.addImage(SFSymbol.named(name).image);img.imageSize=new Size(size,size);img.tintColor=color(tone);return img;
}
function metric(parent,icon,label,value,unit,tone="white",small=false){
  const col=parent.addStack();col.layoutVertically();col.spacing=3;
  const top=col.addStack();top.centerAlignContent();top.spacing=4;
  glyph(top,icon,tone,small?11:12);txt(top,label,small?10:11,"regular","muted");
  const val=col.addStack();val.bottomAlignContent();val.spacing=2;
  txt(val,value,small?21:23,"medium",value==="--"?"muted":"white");
  const u=txt(val,unit,9,"regular","muted");u.minimumScaleFactor=0.8;
  return col;
}
function makeWidget(s){
  const w=new ListWidget();w.backgroundColor=color("bg");w.setPadding(13,14,12,14);
  const sm=config.widgetFamily==="small";
  const header=w.addStack();header.centerAlignContent();header.spacing=5;
  const title=header.addStack();title.layoutVertically();title.spacing=3;
  txt(title,DISH_TITLE,sm?12:16,"semibold");
  const state=title.addStack();state.centerAlignContent();state.spacing=4;
  glyph(state,"circle.fill",s.tone,7);txt(state,s.status,11,"medium",s.tone);
  if(!sm){
    txt(title,s.demo?"DEMO DATA":s.at?"Updated "+stamp(s.at):s.lastSeen?"Last seen "+stamp(s.lastSeen):"No local connection",10,"regular","muted");
    txt(title,s.uptime!=null?"Uptime "+duration(s.uptime):s.at?"Local telemetry":s.invalidHost?"Edit widget parameter":"Connect to terminal network",10,"regular","muted");
  }
  header.addSpacer();
  try {
    const product=header.addImage(Image.fromData(Data.fromBase64String(PRODUCT_IMAGE)));
    product.imageSize=new Size(sm?34:54,sm?34:54);
    product.applyFittingContentMode();
  }catch(e){
    glyph(header,"antenna.radiowaves.left.and.right",s.tone,sm?22:30);
    console.log("Product image unavailable: "+e);
  }
  w.addSpacer();
  const row=w.addStack();row.layoutHorizontally();
  metric(row,"arrow.down","Download",mbps(s.down),"Mb/s","green",sm);
  row.addSpacer();
  metric(row,"arrow.up","Upload",mbps(s.up),"Mb/s","muted",sm);
  if(sm){w.addSpacer(8);const second=w.addStack();second.layoutHorizontally();
    metric(second,"waveform.path","Latency",number(s.ping),"ms","muted",true);second.addSpacer();
    metric(second,"bolt.fill","Power",number(s.power),"W","muted",true);
    w.addSpacer(3);txt(w,s.demo?"DEMO":s.at?"Updated "+stamp(s.at):s.lastSeen?"Last seen "+stamp(s.lastSeen):"No local connection",8,"regular","muted");
  }else{
    row.addSpacer();metric(row,"waveform.path","Latency",number(s.ping),"ms","muted");
    row.addSpacer();metric(row,"bolt.fill","Power",number(s.power),"W","muted");
  }
  w.refreshAfterDate=new Date(Date.now()+effectiveRefresh()*60000);
  w.url="scriptable:///run?scriptName="+encodeURIComponent(Script.name())+"&widgetParameter="+encodeURIComponent(WIDGET_PARAMETER);
  return w;
}
async function main(){
  if(config.runsInApp && !config.runsInWidget && !DEMO) await chooseRefresh();
  const s=await snapshot();const w=makeWidget(s);
  if(config.runsInWidget)Script.setWidget(w);
  else {console.log(JSON.stringify(s));await w.presentMedium();}
  Script.complete();
}
await main();
