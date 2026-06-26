import { prisma } from '../config/prisma.js'; import { env } from '../config/env.js';
export async function getRecommendations(){
 const balances=await prisma.bankBalance.findMany({orderBy:{recordedAt:'desc'},take:100,include:{bank:true}}); const requests=await prisma.request.findMany({orderBy:{requestedAt:'desc'},take:200,include:{bank:true,agency:true,category:true}});
 const datos={bancos: balances.map(b=>({nombre:b.bank.name,saldoDisponible:Number(b.balance)})), solicitudes: requests.map(r=>({id:r.id,banco:r.bank.name,agencia:r.agency.name,categoria:r.category.name,estado:r.status,monto:Number(r.amount),aprobado:Number(r.approvedAmount||0)})), metricas:{totalDisponible:balances.reduce((a,b)=>a+Number(b.balance),0),totalComprometido:requests.filter(r=>r.status.includes('aprobado')).reduce((a,r)=>a+Number(r.approvedAmount||r.amount),0),totalPendiente:requests.filter(r=>r.status==='pendiente').reduce((a,r)=>a+Number(r.amount),0)}};
 if(!env.paApiCopilot) return {recommendation:'Configure PA_API_COPILOT para obtener recomendaciones IA.',datos};
 const resp=await fetch(env.paApiCopilot,{method:'POST',headers:{'Content-Type':'application/json','x-api-key':env.paApiKey},body:JSON.stringify({fechaHora:new Date().toISOString(),datos})});
 return resp.json();
}
