import { Controller, Get } from '@nestjs/common';
import { AppService } from 'src/app.service';
import { PrismaService } from 'src/resources/prisma/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prismaService: PrismaService,
  ) {}

  @Get()
  async getHello(): Promise<string> {
    const res = await this.prismaService.todo.findMany();
    console.log(res);
    return this.appService.getHello();
  }
}
