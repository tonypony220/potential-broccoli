import { Module } from '@nestjs/common';
import { CasesModule } from './cases/cases.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, CasesModule],
})
export class AppModule {}
