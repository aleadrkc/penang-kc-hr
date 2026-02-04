import { Injectable } from '@nestjs/common';

export type PayrollInput = {
  baseSalary: number;
  epfApplicable: boolean;
  epfRateEmployee: number;
  epfRateEmployer: number;
  socsoApplicable: boolean;
  eisApplicable: boolean;
};

export type PayrollResult = {
  grossPay: number;
  netPay: number;
  epfEmployee: number;
  epfEmployer: number;
  socsoEmployee: number;
  eisEmployee: number;
};

@Injectable()
export class MalaysiaPayrollEngine {
  calculate(input: PayrollInput): PayrollResult {
    const grossPay = input.baseSalary;
    const epfEmployee = input.epfApplicable
      ? (grossPay * input.epfRateEmployee) / 100
      : 0;
    const epfEmployer = input.epfApplicable
      ? (grossPay * input.epfRateEmployer) / 100
      : 0;
    const socsoEmployee = input.socsoApplicable ? grossPay * 0.005 : 0;
    const eisEmployee = input.eisApplicable ? grossPay * 0.002 : 0;
    const netPay = grossPay - epfEmployee - socsoEmployee - eisEmployee;

    return {
      grossPay: round2(grossPay),
      netPay: round2(netPay),
      epfEmployee: round2(epfEmployee),
      epfEmployer: round2(epfEmployer),
      socsoEmployee: round2(socsoEmployee),
      eisEmployee: round2(eisEmployee),
    };
  }
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
