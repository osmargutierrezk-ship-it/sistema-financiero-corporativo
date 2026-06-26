import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import cookieParser from 'cookie-parser'; import rateLimit from 'express-rate-limit'; import morgan from 'morgan'; import { env } from './config/env.js'; import { verifyCsrf } from './middleware/csrf.js'; import { errorHandler } from './middleware/error.js';
import authRoutes from './routes/auth.js'; import userRoutes from './routes/users.js'; import configRoutes from './routes/config.js'; import externalRoutes from './routes/external.js'; import requestRoutes from './routes/requests.js'; import dashboardRoutes from './routes/dashboard.js'; import integrationRoutes from './routes/integrations.js';
const app=express();
app.use(helmet()); app.use(cors({origin:env.frontendUrl,credentials:true})); app.use(express.json({limit:'2mb'})); app.use(cookieParser()); app.use(morgan('combined')); app.use(rateLimit({windowMs:60_000,limit:100}));
app.get('/api/health',(_,res)=>res.json({ok:true,service:'backend-financiero'}));
app.use('/api/auth',authRoutes); app.use('/api', externalRoutes); app.use(verifyCsrf); app.use('/api/users',userRoutes); app.use('/api/config',configRoutes); app.use('/api/requests',requestRoutes); app.use('/api/dashboard',dashboardRoutes); app.use('/api/integrations',integrationRoutes); app.use(errorHandler);
app.listen(env.port,()=>console.log(`API Finanzas en puerto ${env.port}`));
