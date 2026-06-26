import { prisma } from '../config/prisma.js';
export async function audit(userId:string|undefined, action:string, details:any){ await prisma.auditLog.create({data:{userId,action,details}}).catch(console.error); }
