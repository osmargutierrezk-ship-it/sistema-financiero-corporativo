import { Request, Response, NextFunction } from 'express'; import jwt from 'jsonwebtoken'; import { env } from '../config/env.js';
export type AuthUser={id:string;username:string;email:string;role:string;agencyId?:string|null};
declare global { namespace Express { interface Request { user?: AuthUser } } }
export function signToken(user:AuthUser){ return jwt.sign(user, env.jwtSecret, { expiresIn:'7d' }); }
export function requireAuth(req:Request,res:Response,next:NextFunction){ const token=req.cookies?.token; if(!token) return res.status(401).json({message:'No autenticado'}); try{ req.user=jwt.verify(token, env.jwtSecret) as AuthUser; next(); }catch{ return res.status(401).json({message:'Sesión inválida o expirada'});} }
export const requireRole=(...roles:string[])=>(req:Request,res:Response,next:NextFunction)=> req.user && roles.includes(req.user.role) ? next() : res.status(403).json({message:'No autorizado'});
export function requireApiKey(req:Request,res:Response,next:NextFunction){ if(req.header('x-api-key')!==env.externalApiKey) return res.status(401).json({message:'x-api-key inválida'}); next(); }
