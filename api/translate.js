// Translation is optional. This service sends only the requested short phrase to MyMemory.
import {localPhrase} from '../src/phrases.js';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 let b=req.body||{};if(typeof b==='string'){try{b=JSON.parse(b)}catch{return res.status(400).json({error:'Invalid request'})}}
 const input=typeof b.text==='string'?b.text.trim():'',from=b.from;
 if(!['en','th','ko'].includes(from)||!['en','th','ko'].includes(b.to)||!input||new TextEncoder().encode(input).length>450)return res.status(400).json({error:'Unsupported phrase'});
 if(from===b.to)return res.json({text:input,local:true});
 const local=localPhrase(input,b.to);if(local)return res.json({text:local,local:true});
 try{let u=new URL('https://api.mymemory.translated.net/get');u.searchParams.set('q',input);u.searchParams.set('langpair',from+'|'+b.to);let r=await fetch(u,{signal:AbortSignal.timeout(4500)});let j=await r.json();let t=j?.responseData?.translatedText;if(!r.ok||j.responseStatus!==200||typeof t!=='string'||!t.trim()||t.includes('MYMEMORY WARNING'))return res.status(502).json({error:'Translation unavailable'});return res.json({text:t.slice(0,350)})}catch{return res.status(502).json({error:'Translation unavailable'})}
}
