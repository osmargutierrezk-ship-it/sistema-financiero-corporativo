import crypto from 'crypto'; import { env } from '../config/env.js';
export function signPayload(payload:any){ return 'sha256='+crypto.createHmac('sha256',env.paApiEmailSecret).update(JSON.stringify(payload)).digest('hex'); }
