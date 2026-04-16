import { Elysia } from 'elysia';
import { db } from './src/db';
import { users } from './src/schema';
import { eq } from 'drizzle-orm';

const app = new Elysia()
  .get('/', () => 'Hello Elysia!')
  .get('/users', async () => {
    const allUsers = await db.select().from(users);
    return allUsers;
  })
  .post('/users', async ({ body }: { body: { name: string; email: string } }) => {
    const newUser = await db.insert(users).values(body).returning();
    return newUser;
  })
  .get('/users/:id', async ({ params: { id } }) => {
    const user = await db.select().from(users).where(eq(users.id, parseInt(id)));
    return user[0] || { error: 'User not found' };
  })
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);