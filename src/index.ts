import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql";
import { eq } from "drizzle-orm";
import { usersTable } from "./db/schema";

const db = drizzle(process.env.DB_FILE_NAME!);

async function main() {
  const user: typeof usersTable.$inferInsert = {
    name: "John",
    age: 30,
    email: "john@example.com",
  };

  // await db.insert(usersTable).values(user);
  // console.log("New user created!");

  await db.delete(usersTable).where(eq(usersTable.id, 4));

  const users = await db.select().from(usersTable);
  console.log("Getting all users from db:", users);
}

main();
