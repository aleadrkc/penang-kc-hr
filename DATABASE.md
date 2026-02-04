# DATABASE – Structure & Seed (Drizzle)

Database: PostgreSQL-compatible (Postgres or YugabyteDB).
ORM: Drizzle.

## Tables (v0)

- `groups` – tenants
- `companies` – companies under a group
- `users` – login identities (linked to Firebase uid)
- `user_groups` – user role in group (GROUP_ADMIN / GROUP_VIEWER)
- `user_companies` – user role in company (COMPANY_ADMIN / HR / MANAGER / EMPLOYEE)
- `employees` – employees belonging to a company
- `employment_details` – salary, department, etc.
- `employee_statutory_profiles` – EPF/SOCSO/EIS/PCB config (MY)
- `payroll_runs` – one payroll run for a company
- `payroll_lines` – one row per employee in a run

(*More tables like payroll_components / payroll_line_items can be added later.*)

## Seed data (v0)

Seed script should create:

1. Group:
   - name: `Demo Group`
2. Company:
   - name: `Demo Malaysia Company`
   - country_code: `MY`
   - currency_code: `MYR`
3. User (admin):
   - email: `demo.admin@demo.local`
   - full_name: `Demo Admin`
   - status: `ACTIVE`
4. User membership:
   - user_groups: user is `GROUP_ADMIN` of Demo Group
   - user_companies: user is `COMPANY_ADMIN` of Demo Malaysia Company
5. Employee:
   - employee_code: `EMP001`
   - full_name: `Demo Employee`
   - email: `demo.employee@demo.local`
   - employment_type: `PERMANENT`
   - employment_start: `2025-01-01`
6. Employment details:
   - base_salary: `5000.00`
   - pay_currency: `MYR`
   - pay_type: `MONTHLY`
   - payroll_group: `MONTHLY`
7. Statutory profile:
   - epf_applicable: true
   - epf_rate_employee: `11.00`
   - epf_rate_employer: `13.00`
   - socso_applicable: true
   - socso_scheme: `A`
   - eis_applicable: true
   - pcb_resident: true
   - pcb_category: `SINGLE`