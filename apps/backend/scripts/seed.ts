import { config } from 'dotenv';
import { resolve } from 'path';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import * as schema from '../src/db/schema';

config({ path: resolve(__dirname, '../../../.env') });

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }

  const pool = new Pool({ connectionString });
  const db = drizzle(pool);

  const existingGroup = await db
    .select()
    .from(schema.groups)
    .where(eq(schema.groups.name, 'Demo Group'))
    .limit(1);

  if (existingGroup.length > 0) {
    console.log('Seed already exists.');
    await pool.end();
    return;
  }

  const [group] = await db
    .insert(schema.groups)
    .values({ name: 'Demo Group' })
    .returning();

  const [company] = await db
    .insert(schema.companies)
    .values({
      groupId: group.id,
      name: 'Demo Malaysia Company',
      countryCode: 'MY',
      currencyCode: 'MYR',
    })
    .returning();

  const [user] = await db
    .insert(schema.users)
    .values({
      email: 'demo.admin@demo.local',
      fullName: 'Demo Admin',
      status: 'ACTIVE',
    })
    .returning();

  await db.insert(schema.userGroups).values({
    userId: user.id,
    groupId: group.id,
    role: 'GROUP_ADMIN',
  });

  await db.insert(schema.userCompanies).values({
    userId: user.id,
    companyId: company.id,
    role: 'COMPANY_ADMIN',
  });

  const [employee] = await db
    .insert(schema.employees)
    .values({
      companyId: company.id,
      employeeCode: 'EMP001',
      fullName: 'Demo Employee',
      email: 'demo.employee@demo.local',
      employmentType: 'PERMANENT',
      employmentStart: new Date('2025-01-01'),
    })
    .returning();

  await db.insert(schema.employmentDetails).values({
    employeeId: employee.id,
    baseSalary: '5000.00',
    payCurrency: 'MYR',
    payType: 'MONTHLY',
    payrollGroup: 'MONTHLY',
  });

  await db.insert(schema.employeeStatutoryProfiles).values({
    employeeId: employee.id,
    epfApplicable: true,
    epfRateEmployee: '11.00',
    epfRateEmployer: '13.00',
    socsoApplicable: true,
    socsoScheme: 'A',
    eisApplicable: true,
    pcbResident: true,
    pcbCategory: 'SINGLE',
  });

  console.log('Seed complete.');
  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
