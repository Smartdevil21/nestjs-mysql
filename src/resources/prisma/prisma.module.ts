import { Module } from '@nestjs/common';
import { PrismaService } from 'src/resources/prisma/prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
