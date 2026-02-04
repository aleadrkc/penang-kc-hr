import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { PayrollService } from './payroll.service';

@Controller()
export class PayrollController {
  constructor(private readonly payrollService: PayrollService) {}

  @Get()
  getHealth() {
    return this.payrollService.getHealth();
  }

  @Get('demo/info')
  getDemoInfo() {
    return this.payrollService.getDemoInfo();
  }

  @Get('demo/payroll')
  runDemoPayroll() {
    return this.payrollService.runDemoPayroll();
  }

  @Post('payroll/runs')
  createRun(@Body() body: { companyId: number; periodStart?: string; periodEnd?: string }) {
    return this.payrollService.createRun(body);
  }

  @Post('payroll/runs/:id/calculate')
  calculateRun(@Param('id', ParseIntPipe) id: number) {
    return this.payrollService.calculateRun(id);
  }

  @Get('payroll/runs/:id/lines')
  getRunLines(@Param('id', ParseIntPipe) id: number) {
    return this.payrollService.getRunLines(id);
  }
}
