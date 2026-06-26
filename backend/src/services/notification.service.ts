import { prisma } from '../config/prisma.js'; import { env } from '../config/env.js'; import { signPayload } from '../utils/hmac.js';
export async function sendDecisionNotification(requestId:string, type='decision'){
  const req=await prisma.request.findUniqueOrThrow({where:{id:requestId},include:{user:true,bank:true,agency:true,category:true}});
  const linkRegistro=`${env.paFrontendUrl}/requests/${req.id}`;
  const payload={idSolicitud:req.id,emailContador:req.user.email,usuarioContador:req.user.username,estado:req.status.toUpperCase(),montoSolicitado:Number(req.amount),montoAprobado:Number(req.approvedAmount||0),montoRechazado:req.status==='rechazado'?Number(req.amount):Math.max(0,Number(req.amount)-Number(req.approvedAmount||0)),banco:req.bank.name,agencia:req.agency.name,categoriaGasto:req.category.name,fechaSolicitud:req.requestedAt.toISOString(),fechaResolucion:(req.approvedAt||req.rejectedAt||new Date()).toISOString(),comentario:req.rejectionReason||'Solicitud procesada.',linkRegistro,datosFinancieros:{}};
  let log=await prisma.notificationLog.create({data:{requestId:req.id,notificationType:type,targetUrl:env.paApiEmail||'NO_CONFIGURADO',requestPayload:payload}});
  if(!env.paApiEmail) return log;
  let responseStatus:number|undefined, responseBody='', success=false, attempts=0;
  for(let i=0;i<env.paApiEmailRetries;i++){ attempts++; try{ const r=await fetch(env.paApiEmail,{method:'POST',headers:{'Content-Type':'application/json','x-signature':signPayload(payload)},body:JSON.stringify(payload),signal:AbortSignal.timeout(env.paApiEmailTimeout)}); responseStatus=r.status; responseBody=await r.text(); success=r.ok; if(success) break; }catch(e:any){ responseBody=e.message; }}
  return prisma.notificationLog.update({where:{id:log.id},data:{responseStatus,responseBody,success,attempts}});
}
