import { hashPassword, verifyPassword } from 'better-auth/crypto';

async function test() {
  const password = 'Admin123!';
  const hash = await hashPassword(password);
  console.log('Generated hash:', hash);
  
  const result = await verifyPassword(password, hash);
  console.log('Verify result:', result);
}

test().catch(console.error);