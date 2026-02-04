import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module';
import { AuthModule } from './auth/auth.module';
import { PayrollModule } from './payroll/payroll.module';

@Module({
  imports: [DbModule, AuthModule, PayrollModule],
})
export class AppModule {}
