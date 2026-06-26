import { Router } from 'express'; import { prisma } from '../config/prisma.js'; import { requireAuth, requireRole } from '../middleware/auth.js'; import { sendDecisionNotification } from '../services/notification.service.js';
const r=Router(); r.use(requireAuth, requireRole('admin','autorizador_central'));
r.get('/notifications', async(req,res)=>res.json(await prisma.notificationLog.findMany({include:{request:true},orderBy:{createdAt:'desc'},take:500})));
r.post('/notifications/:id/resend', async(req,res)=>{ const log=await prisma.notificationLog.findUniqueOrThrow({where:{id:req.params.id}}); res.json(await sendDecisionNotification(log.requestId,'manual_resend')); });
export default r;
