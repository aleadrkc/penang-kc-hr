import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  boolean,
  date,
  timestamp,
} from 'drizzle-orm/pg-core';

export const groups = pgTable('groups', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
});

export const companies = pgTable('companies', {
  id: serial('id').primaryKey(),
  groupId: integer('group_id')
    .notNull()
    .references(() => groups.id),
  name: text('name').notNull(),
  countryCode: text('country_code').notNull(),
  currencyCode: text('currency_code').notNull(),
});

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull(),
  fullName: text('full_name').notNull(),
  status: text('status').notNull(),
  firebaseUid: text('firebase_uid'),
});

export const userGroups = pgTable('user_groups', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id),
  groupId: integer('group_id')
    .notNull()
    .references(() => groups.id),
  role: text('role').notNull(),
});

export const userCompanies = pgTable('user_companies', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id),
  companyId: integer('company_id')
    .notNull()
    .references(() => companies.id),
  role: text('role').notNull(),
});

export const employees = pgTable('employees', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id')
    .notNull()
    .references(() => companies.id),
  employeeCode: text('employee_code').notNull(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  employmentType: text('employment_type').notNull(),
  employmentStart: date('employment_start', { mode: 'date' }).notNull(),
});

export const employmentDetails = pgTable('employment_details', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id')
    .notNull()
    .references(() => employees.id),
  baseSalary: numeric('base_salary', { precision: 12, scale: 2 }).notNull(),
  payCurrency: text('pay_currency').notNull(),
  payType: text('pay_type').notNull(),
  payrollGroup: text('payroll_group').notNull(),
});

export const employeeStatutoryProfiles = pgTable('employee_statutory_profiles', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id')
    .notNull()
    .references(() => employees.id),
  epfApplicable: boolean('epf_applicable').notNull(),
  epfRateEmployee: numeric('epf_rate_employee', { precision: 5, scale: 2 })
    .notNull()
    .default('0'),
  epfRateEmployer: numeric('epf_rate_employer', { precision: 5, scale: 2 })
    .notNull()
    .default('0'),
  socsoApplicable: boolean('socso_applicable').notNull(),
  socsoScheme: text('socso_scheme').notNull(),
  eisApplicable: boolean('eis_applicable').notNull(),
  pcbResident: boolean('pcb_resident').notNull(),
  pcbCategory: text('pcb_category').notNull(),
});

export const payrollRuns = pgTable('payroll_runs', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id')
    .notNull()
    .references(() => companies.id),
  periodStart: date('period_start', { mode: 'date' }).notNull(),
  periodEnd: date('period_end', { mode: 'date' }).notNull(),
  status: text('status').notNull(),
  createdAt: timestamp('created_at', { withTimezone: false })
    .defaultNow()
    .notNull(),
});

export const payrollLines = pgTable('payroll_lines', {
  id: serial('id').primaryKey(),
  payrollRunId: integer('payroll_run_id')
    .notNull()
    .references(() => payrollRuns.id),
  employeeId: integer('employee_id')
    .notNull()
    .references(() => employees.id),
  grossPay: numeric('gross_pay', { precision: 12, scale: 2 }).notNull(),
  netPay: numeric('net_pay', { precision: 12, scale: 2 }).notNull(),
  epfEmployee: numeric('epf_employee', { precision: 12, scale: 2 }).notNull(),
  epfEmployer: numeric('epf_employer', { precision: 12, scale: 2 }).notNull(),
  socsoEmployee: numeric('socso_employee', { precision: 12, scale: 2 }).notNull(),
  eisEmployee: numeric('eis_employee', { precision: 12, scale: 2 }).notNull(),
});
