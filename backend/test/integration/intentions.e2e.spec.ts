import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../src/app.module';
import { IntentionStatus } from '../../src/modules/intentions/entities/intention.entity';

describe('IntentionsController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/api/intentions (POST)', () => {
    it('should create a new intention', () => {
      return request(app.getHttpServer())
        .post('/api/intentions')
        .send({
          name: 'Integration Test User',
          email: `test-${Date.now()}@example.com`,
          phone: '1234567890',
          company: 'Test Company',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('id');
          expect(res.body.data.status).toBe(IntentionStatus.PENDING);
          expect(res.body.message).toBeDefined();
        });
    });

    it('should fail with invalid data', () => {
      return request(app.getHttpServer())
        .post('/api/intentions')
        .send({
          name: 'Te',
          email: 'invalid-email',
          phone: '123',
        })
        .expect(400);
    });

    it('should fail with duplicate email', async () => {
      const email = `duplicate-${Date.now()}@example.com`;

      await request(app.getHttpServer()).post('/api/intentions').send({
        name: 'First User',
        email,
        phone: '1234567890',
        company: 'Company A',
      });

      return request(app.getHttpServer())
        .post('/api/intentions')
        .send({
          name: 'Second User',
          email,
          phone: '0987654321',
          company: 'Company B',
        })
        .expect(409);
    });
  });

  describe('/api/intentions (GET)', () => {
    it('should require admin authentication', () => {
      return request(app.getHttpServer())
        .get('/api/intentions')
        .expect(401);
    });

    it('should return intentions list with admin secret', () => {
      return request(app.getHttpServer())
        .get('/api/intentions')
        .set('x-admin-secret', process.env.ADMIN_SECRET || 'admin123')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toBeInstanceOf(Array);
          expect(res.body.meta).toHaveProperty('total');
        });
    });
  });
});
