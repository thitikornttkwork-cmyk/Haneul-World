import {randomBytes} from 'node:crypto';
// Small ephemeral public town relay. No persistent chat, no account information.
// An optional durable service should replace this for a larger deployment.
const state=globalThis.haneulPublicV2||(globalThis.haneulPublicV2={players:new Map(),events:[],seq:0});
const text=(v,n=150)=>typeof v==='string'?v.replace(/[\x00-\x1f\x7f]/g,' ').trim().slice(0,n):'';
const number=(v,lo,hi,f=0)=>Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):f;
const emotes=new Set(['','dance','wave','bow','cheer','sit','hit','cast']);
const player=(s,id)=>({id,name:text(s?.name,24)||'Traveller',x:number(s?.x,-50,50),z:number(s?.z,-50,50,8),y:number(s?.y,0,2.5),r:number(s?.r,-Math.PI*3,Math.PI*3),moving:!!s?.moving,avatar:Number.isInteger(s?.avatar)?Math.max(0,Math.min(2,s.avatar)):0,emote:emotes.has(s?.emote)?s.emote:''});
const prune=now=>{for(let [id,p] of state.players)if(now-p.seen>18000)state.players.delete(id);state.events=state.events.filter(x=>now-x.at<20000).slice(-150)};
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 if(Number(req.headers['content-length'])>6000)return res.status(413).json({error:'Too large'});
 let b=req.body||{};if(typeof b==='string'){try{b=JSON.parse(b)}catch{return res.status(400).json({error:'Invalid request'})}}
 if(!b||typeof b!=='object')return res.status(400).json({error:'Invalid request'});
 const now=Date.now();prune(now);let id=text(b.id,40),p=state.players.get(id);
 if(b.action==='join'){if(state.players.size>=50)return res.status(503).json({error:'Public town is full. Try again.'});id=randomBytes(16).toString('hex');p={id,publicId:randomBytes(8).toString('hex'),seen:now,post:0,chat:0,data:null};p.data=player(b.state,p.publicId);state.players.set(id,p)}
 else if(!p)return res.status(404).json({error:'Session expired. Rejoining…'});
 else if(b.action==='leave'){state.players.delete(id);return res.json({ok:true})}
 else if(b.action!=='poll')return res.status(400).json({error:'Unknown action'});
 if(b.action==='poll'){if(now-p.post<160)return res.status(429).json({error:'Too fast'});p.post=now;p.seen=now;p.data=player(b.state,p.publicId);if(b.chat&&now-p.chat>300){let original=text(b.chat.text,280),ko=text(b.chat.ko,300);if(original){p.chat=now;state.events.push({type:'chat',id:p.publicId,name:p.data.name,text:original,ko,lang:['ko','en','th'].includes(b.chat.lang)?b.chat.lang:'en',seq:++state.seq,at:now})}}}
 const after=b.action==='join'?state.seq:number(b.after,0,Number.MAX_SAFE_INTEGER,0);
 return res.json({id,players:[...state.players.values()].map(p2=>({...p2.data,id:p2===p?'self':p2.publicId})),events:state.events.filter(e=>e.seq>after&&e.id!==p.publicId),seq:state.seq,online:state.players.size});
}
