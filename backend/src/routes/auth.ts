import { Router } from 'express'; import bcrypt from 'bcryptjs'; import { z } from 'zod'; import { prisma } from '../config/prisma.js'; import { signToken, requireAuth } from '../middleware/auth.js'; import { issueCsrf } from '../middleware/csrf.js'; import { audit } from '../utils/audit.js'; import { env } from '../config/env.js';
const r=Router();
r.get('/csrf', issueCsrf);
r.post('/login', async(req,res)=>{ const s=z.object({username:z.string(),password:z.string()}).safeParse(req.body); if(!s.success) return res.status(400).json({message:'Credenciales requeridas'}); const u=await prisma.user.findFirst({where:{OR:[{username:s.data.username},{email:s.data.username}]}}); if(!u || !await bcrypt.compare(s.data.password,u.passwordHash)) return res.status(401).json({message:'Usuario o contraseña inválidos'}); const user={id:u.id,username:u.username,email:u.email,role:u.role,agencyId:u.agencyId}; const token=signToken(user); res.cookie('token',token,{httpOnly:true,secure:env.nodeEnv==='production',sameSite:'strict',maxAge:7*24*60*60*1000}); await audit(u.id,'LOGIN',{}); res.json({user}); });
r.post('/logout', requireAuth, async(req,res)=>{ await audit(req.user?.id,'LOGOUT',{}); res.clearCookie('token'); res.json({ok:true}); });
r.get('/me', requireAuth, (req,res)=>res.json({user:req.user}));
export default r;
