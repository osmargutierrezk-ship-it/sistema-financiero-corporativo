const API=import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
let csrfToken='';
export async function initCsrf(){ const r=await fetch(`${API}/auth/csrf`,{credentials:'include'}); const j=await r.json(); csrfToken=j.csrfToken; }
export async function api(path:string, options:RequestInit={}){ const method=options.method||'GET'; const headers:any={'Content-Type':'application/json',...(options.headers||{})}; if(!['GET','HEAD','OPTIONS'].includes(method.toUpperCase())) headers['x-csrf-token']=csrfToken; const r=await fetch(`${API}${path}`,{...options,headers,credentials:'include'}); if(!r.ok) throw new Error((await r.json().catch(()=>({message:'Error'}))).message); const ct=r.headers.get('content-type')||''; return ct.includes('application/json')?r.json():r.blob(); }
