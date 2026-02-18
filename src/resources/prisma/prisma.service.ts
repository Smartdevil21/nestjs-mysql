import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from 'src/resources/prisma/generated/client';

export class PrismaService extends PrismaClient {
  constructor() {
    const mysqlDBAdapter = new PrismaMariaDb({
      host: process.env.DATABASE_HOST,
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      connectionLimit: 5,
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    super({
      adapter: mysqlDBAdapter,
    });
  }
}
