import { DataSource } from 'typeorm';
import { Intention } from '../modules/intentions/entities/intention.entity';
import { Invitation } from '../modules/intentions/entities/invitation.entity';
import { Member } from '../modules/members/entities/member.entity';
import { Referral } from '../modules/referrals/entities/referral.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'networking_platform',
  entities: [Intention, Invitation, Member, Referral],
  synchronize: true,
  logging: true,
});

async function initDatabase() {
  try {
    console.log('Connecting to database...');
    await dataSource.initialize();
    console.log('✓ Database connected');
    console.log('✓ Tables synchronized');
    await dataSource.destroy();
    console.log('✓ Connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initDatabase();
