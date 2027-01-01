// Starlink Widget for iOS
// Version 1.5
// Created by Benjamin Arnulf
// Developed with ChatGPT
// Copyright © 2026–2027 Benjamin Arnulf
// License: MIT (source code and original documentation; third-party trademarks excluded).
// Independent personal project; not affiliated with SpaceX, Starlink, Scriptable, Apple, or the author's employer.
// Embedded dish illustration: original AI-generated artwork, not an official product photograph.

// Starlink | Scriptable widget v1.5
// Read-only local telemetry. No account, API key, cloud or Shortcut.
// Run while connected to the Starlink terminal network; allow Local Network access if requested.
// Widget parameter "1", "5", "10" or "30" overrides the saved interval in minutes.
// Advanced: name=Home;ip=192.168.100.1;refresh=5 (all fields optional).
// Widget parameter "demo" shows clearly labeled sample data.
// Actual throughput is traffic, not a speed test.
const PRODUCT_IMAGE = "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAYAAAA9zQYyAAAyeklEQVR42u19d5wd1Xn2c87M3L637K60u2qoIFEEAgSiSEiAKDYGUwxYptpxPjvGJXESO3YMThzbPxKXfMGNYMD0KoyxSeLPuGHHNgZpm1aFqq5takja3Tt9zvfHtDNz7929KwlJoPP8flvunTPnnJl55p3nvO97zgACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICRw2I93NYQQ93BwQEBAQONQ675RUQeKdD3EQChxyCdAICAgLvFgiLLvCugyC1gICAgICAgICAgICAgICAQBzCYyIgIHDwcDRZlKPpWI9aiIssICBQP4TFOLJR7fqwOsqPVkZA4LDhiJjWJCCwvyAYP4kPAullApQAzDvcx3/AkA93BwQOGL68IBiX1Cji+AX/geNPaAIl+zC1bTrpeW2IvfDspfU3zNzmCKm8n265pQu///1z6Ou7F6a5rXoF0jSA9QOOWasJIaGOUJAxfqqV2582qm+gWVJoPA2NjTO4b238929NbBmwoVmMOA7Dpg0hb3yy8p/5n/h38XIbNjjo6rIxPOzU7PDMpf+KKWefH3y+/wdfw+3ffxk3frELrXMuAWhJyK0jDGMROU7gAyF0Tcw9++O49St/wF1fe6YmIUcjcLWyo+07WvnRwBjDLo1h7YCN51bugHTqPaOd05onXODtwf6cWxbb76A8anlpwJOqmlSI78OXG42Q8bpqlR2tzWr7RcsnALQAGARgHIxTIzBOjMdCkxr7jAEKoIBkslRXh+qxlOOpp5669rds9fLPA/jgqCdc4O3FeM7xuC10a+tFMIy5mDOH4KWX7qy7oeuvv4VcsPSixlwuOzOVSh0jSVLOskzdth2VMVYul1XNMk3ddhzNNE0NcDTTNI2RsmoZum44INbAYL/1wgt/sDa8vsYB7CNi4CYIfXBQzcNQ77mtRoS6PRajeRqq4Qv/+C/K6fNPPall4sSrG/IN71EUZZYkSQ2EEMmrzGFglm3ZLhzHZI5jANAcx9EtyzIYY2WHMdW27WHbdoYcx9YNwyw7jjPkOPaQbTtlxtiwZVmq4zia4zhlXdd127ZV27bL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";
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
const DISH_TITLE=PARAMETERS.name ? (/^starlink\b/i.test(PARAMETERS.name) ? PARAMETERS.name : "Starlink "+PARAMETERS.name).toUpperCase() : "STARLINK";
const C = {bg:"#101114",white:"#F4F5F7",muted:"#969CA6",green:"#92E85B",amber:"#FFBD61",gold:"#F5C451",red:"#FF706D",line:"#30343B"};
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
  menu.title="Starlink v1.5";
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
function hardwareInfo(f){
  const info=nested(f,1);
  const raw=info?get(info,2,2):null;
  const hardware=raw&&raw.length<=100?String.fromCharCode(...raw).replace(/[^a-zA-Z0-9_.-]/g,""):"";
  // Identify explicit model names and well-known production/prototype revisions.
  // Never infer the dish from its IP, subscription name, or router mode.
  const model=/^(?:rev_)?mini(?:[0-9]|_|$)/i.test(hardware)?"Mini":
    /^(?:standard(?:[0-9]|_|$)|rev[34]_(?:proto|prod)[0-9]+$)/i.test(hardware)?"Standard":
    /^rev_hp[0-9]/i.test(hardware)?"High Performance":null;
  return {hardware,model};
}
function parseStatus(f){
  const state=nested(f,2), outage=nested(f,1014);
  if(!state && !nested(f,1) && get(f,1009,5)===null) throw Error("Dish payload not recognized");
  const ping=valid(get(f,1009,5),0.01,60000);
  const drop=valid(get(f,1003,5)??0,0,1);
  const cause=outage?get(outage,1,0):null;
  const reasons={1:"Booting",2:"Stowed",3:"Thermal issue",4:"No schedule",5:"No satellites",6:"Obstructed",7:"No downlink",8:"No pings",9:"Aligning",10:"Cable test",11:"Sleeping",12:"Moving"};
  let status="Reachable",tone="amber";
  if(outage!==null){
    status=reasons[cause]||"No link";
    tone=[1,2,6,9,10,11,12].includes(cause)?"amber":"red";
  }else if(drop===1){status="No link";tone="red";}
  else if(drop!==null && drop>=0.1){status="Degraded";tone="amber";}
  else if(ping!==null){status="Online";tone="green";}
  return {status,tone,ping,down:valid(get(f,1007,5)??0),up:valid(get(f,1008,5)??0),
    uptime:state?valid(get(state,1,0)??0):null,power:null,at:Date.now(),...hardwareInfo(f)};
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
  if(DEMO)return{status:"Online",tone:"green",ping:24,down:300000000,up:45000000,power:31,uptime:223200,at:Date.now(),demo:true,model:"Mini"};
  try{
    const [s,h]=await Promise.all([rpc(1004,2004),rpc(1007,2006).catch(e=>{console.log("Power unavailable: "+e);return null;})]);
    const result=parseStatus(s);
    if(h){
      try{result.power=parsePower(h);}catch(e){console.log("Power decode: "+e);}
    }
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
  try{
    const symbol=SFSymbol.named(name);
    if(!symbol||!symbol.image)throw Error("Symbol unavailable");
    const img=parent.addImage(symbol.image);img.imageSize=new Size(size,size);img.tintColor=color(tone);return img;
  }catch(e){
    const replacements={"circle.fill":"●","arrow.down":"↓","arrow.up":"↑","waveform.path":"≈","bolt.fill":"ϟ"};
    return txt(parent,replacements[name]||"•",size,"medium",tone);
  }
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
  const displayTitle=!PARAMETERS.name&&s.model?"STARLINK "+s.model.toUpperCase():DISH_TITLE;
  txt(title,displayTitle,sm?12:16,"semibold");
  const state=title.addStack();state.centerAlignContent();state.spacing=4;
  glyph(state,"circle.fill",s.tone,7);txt(state,s.status,11,"medium",s.tone);
  if(!sm){
    txt(title,s.demo?"DEMO DATA":s.at?"Updated "+stamp(s.at):s.lastSeen?"Last seen "+stamp(s.lastSeen):"No local connection",10,"regular","muted");
    txt(title,s.uptime!=null?"Uptime "+duration(s.uptime)+(!s.model&&s.hardware?" · "+s.hardware.split("_")[0]:""):s.at?(s.hardware?"HW "+s.hardware:"Local telemetry"):s.invalidHost?"Edit widget parameter":"Connect to terminal network",10,"regular","muted");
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
  const row=w.addStack();row.layoutHorizontally();if(typeof row.topAlignContent==="function")row.topAlignContent();
  // Color only when the corresponding telemetry is available. Idle (0 Mb/s) is valid.
  const trafficTone=n=>s.tone==="green"&&valid(n)!==null?"green":"muted";
  const powerTone=valid(s.power,0.1,1000)!==null?"gold":"muted";
  metric(row,"arrow.down","Download",mbps(s.down),"Mb/s",trafficTone(s.down),sm);
  row.addSpacer();
  metric(row,"arrow.up","Upload",mbps(s.up),"Mb/s",trafficTone(s.up),sm);
  if(sm){w.addSpacer(8);const second=w.addStack();second.layoutHorizontally();
    metric(second,"waveform.path","Latency",number(s.ping),"ms","muted",true);second.addSpacer();
    metric(second,"bolt.fill","Power",number(s.power),"W",powerTone,true);
    w.addSpacer(3);txt(w,s.demo?"DEMO":s.at?"Updated "+stamp(s.at):s.lastSeen?"Last seen "+stamp(s.lastSeen):"No local connection",8,"regular","muted");
  }else{
    row.addSpacer();metric(row,"waveform.path","Latency",number(s.ping),"ms","muted");
    row.addSpacer();metric(row,"bolt.fill","Power",number(s.power),"W",powerTone);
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
