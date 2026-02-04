import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { DB } from '../db/db.module';
import * as schema from '../db/schema';
import { MalaysiaPayrollEngine } from './malaysia-payroll.engine';

@Injectable()
export class PayrollService {
  constructor(
    @Inject(DB) private readonly db: NodePgDatabase<typeof schema>,
    private readonly engine: MalaysiaPayrollEngine,
  ) {}

  getHealth() {
    return {
      status: 'ok',
      message: 'Backend is healthy',
      timestamp: new Date().toISOString(),
    };
  }

  async getDemoInfo() {
    const [group] = await this.db.select().from(schema.groups).limit(1);
    const [company] = await this.db.select().from(schema.companies).limit(1);
    const [user] = await this.db.select().from(schema.users).limit(1);
    const [employee] = await this.db.select().from(schema.employees).limit(1);

    return {
      group: group ?? null,
      company: company ?? null,
      user: user ?? null,
      employee: employee ?? null,
    };
  }

  async runDemoPayroll() {
    const [company] = await this.db.select().from(schema.companies).limit(1);
    if (!company) {
      throw new NotFoundException('Demo company not found');
    }

    const now = new Date();
    const periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const [run] = await this.db
      .insert(schema.payrollRuns)
      .values({
        companyId: company.id,
        periodStart,
        periodEnd,
        status: 'OPEN',
      })
      .returning();

    const lines = await this.calculateRun(run.id);

    return {
      runId: run.id,
      lines,
    };
  }

  async createRun(body: {
    companyId: number;
    periodStart?: string;
    periodEnd?: string;
  }) {
    const companyId = Number(body.companyId);
    if (!companyId) {
      throw new BadRequestException('companyId is required');
    }

    const now = new Date();
    const periodStart = body.periodStart
      ? new Date(body.periodStart)
      : new Date(now.getFullYear(), now.getMonth(), 1);
    const periodEnd = body.periodEnd
      ? new Date(body.periodEnd)
      : new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const [run] = await this.db
      .insert(schema.payrollRuns)
      .values({
        companyId,
        periodStart,
        periodEnd,
        status: 'OPEN',
      })
      .returning();

    return run;
  }

  async calculateRun(runId: number) {
    const [run] = await this.db
      .select()
      .from(schema.payrollRuns)
      .where(eq(schema.payrollRuns.id, runId))
      .limit(1);

    if (!run) {
      throw new NotFoundException('Payroll run not found');
    }

    const rows = await this.db
      .select({
        employee: schema.employees,
        details: schema.employmentDetails,
        profile: schema.employeeStatutoryProfiles,
      })
      .from(schema.employees)
      .leftJoin(
        schema.employmentDetails,
        eq(schema.employmentDetails.employeeId, schema.employees.id),
      )
      .leftJoin(
        schema.employeeStatutoryProfiles,
        eq(schema.employeeStatutoryProfiles.employeeId, schema.employees.id),
      )
      .where(eq(schema.employees.companyId, run.companyId));

    if (rows.length === 0) {
      throw new NotFoundException('No employees found for company');
    }

    const computedLines = rows.map(({ employee, details, profile }) => {
      const baseSalary = toNumber(details?.baseSalary);

      const result = this.engine.calculate({
        baseSalary,
        epfApplicable: profile?.epfApplicable ?? false,
        epfRateEmployee: toNumber(profile?.epfRateEmployee),
        epfRateEmployer: toNumber(profile?.epfRateEmployer),
        socsoApplicable: profile?.socsoApplicable ?? false,
        eisApplicable: profile?.eisApplicable ?? false,
      });

      return {
        employeeId: employee.id,
        employeeName: employee.fullName,
        ...result,
      };
    });

    await this.db.transaction(async (tx) => {
      await tx
        .delete(schema.payrollLines)
        .where(eq(schema.payrollLines.payrollRunId, runId));

      await tx.insert(schema.payrollLines).values(
        computedLines.map((line) => ({
          payrollRunId: runId,
          employeeId: line.employeeId,
          grossPay: line.grossPay.toFixed(2),
          netPay: line.netPay.toFixed(2),
          epfEmployee: line.epfEmployee.toFixed(2),
          epfEmployer: line.epfEmployer.toFixed(2),
          socsoEmployee: line.socsoEmployee.toFixed(2),
          eisEmployee: line.eisEmployee.toFixed(2),
        })),
      );
    });

    return computedLines;
  }

  async getRunLines(runId: number) {
    return this.db
      .select({
        id: schema.payrollLines.id,
        payrollRunId: schema.payrollLines.payrollRunId,
        employeeId: schema.payrollLines.employeeId,
        employeeName: schema.employees.fullName,
        grossPay: schema.payrollLines.grossPay,
        netPay: schema.payrollLines.netPay,
        epfEmployee: schema.payrollLines.epfEmployee,
        epfEmployer: schema.payrollLines.epfEmployer,
        socsoEmployee: schema.payrollLines.socsoEmployee,
        eisEmployee: schema.payrollLines.eisEmployee,
      })
      .from(schema.payrollLines)
      .leftJoin(
        schema.employees,
        eq(schema.payrollLines.employeeId, schema.employees.id),
      )
      .where(eq(schema.payrollLines.payrollRunId, runId));
  }
}

function toNumber(value: unknown): number {
  if (value === null || value === undefined) {
    return 0;
  }
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}
