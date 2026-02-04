import { Module } from '@nestjs/common';
import { DbModule } from '../db/db.module';
import { PayrollController } from './payroll.controller';
import { PayrollService } from './payroll.service';
import { MalaysiaPayrollEngine } from './malaysia-payroll.engine';

@Module({
  imports: [DbModule],
  controllers: [PayrollController],
  providers: [PayrollService, MalaysiaPayrollEngine],
})
export class PayrollModule {}
