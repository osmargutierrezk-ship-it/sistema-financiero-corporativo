import bcrypt from 'bcryptjs';
import { prisma } from './config/prisma.js';

async function main(){
  const agency = await prisma.agency.upsert({ where:{name:'Agencia Central'}, update:{}, create:{name:'Agencia Central'} });
  await prisma.bank.upsert({ where:{name:'Banco Industrial'}, update:{}, create:{name:'Banco Industrial'} });
  await prisma.expenseCategory.upsert({ where:{name:'Combustible'}, update:{}, create:{name:'Combustible'} });
  const passwordHash = await bcrypt.hash('Admin12345!', 12);
  await prisma.user.upsert({
    where:{username:'admin'},
    update:{},
    create:{email:'admin@empresa.com', username:'admin', passwordHash, role:'admin', agencyId:agency.id}
  });
  console.log('Seed completado. Usuario admin / Admin12345!');
}
main().finally(()=>prisma.$disconnect());
