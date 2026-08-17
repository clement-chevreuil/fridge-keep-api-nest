import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from '../src/app.module';
import { FoodUnit } from '../src/food/enum/unit.enum';
import { Food } from '../src/food/entities/food.entity';
import request = require('supertest');

describe('Food Endpoints (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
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
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('GET /food', () => {
    it('should return array of foods', () => {
      return request(app.getHttpServer())
        .get('/food')
        .expect(200)
        .expect((res: { body: Food[] }) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('GET /food/:id', () => {
    it('should return a single food', () => {
      return request(app.getHttpServer())
        .get('/food/1')
        .expect((res: { status: number }) => {
          // Expect either 200 (found) or 404 (not found)
          expect([200, 404]).toContain(res.status);
        });
    });
  });

  describe('POST /food', () => {
    it('should create a new food', () => {
      return request(app.getHttpServer())
        .post('/food')
        .send({
          name: 'Apple',
          quantity: 5,
          unit: FoodUnit.KILOGRAM,
          peremption: '2025-12-31',
        })
        .expect(201)
        .expect((res: { body: Food }) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.name).toBe('Apple');
          expect(res.body.quantity).toBe(5);
          expect(res.body.unit).toBe('kg');
        });
    });

    it('should reject invalid data', () => {
      return request(app.getHttpServer())
        .post('/food')
        .send({
          name: '', // Invalid: empty name
        })
        .expect(400);
    });
  });

  describe('PATCH /food/:id', () => {
    it('should update a food', () => {
      return request(app.getHttpServer())
        .patch('/food/1')
        .send({
          name: 'Updated Food',
        })
        .expect((res: { status: number }) => {
          expect([200, 404]).toContain(res.status);
        });
    });
  });

  describe('DELETE /food/:id', () => {
    it('should delete a food or return not found', () => {
      return request(app.getHttpServer())
        .delete('/food/1')
        .expect((res: { status: number }) => {
          expect([200, 204, 404]).toContain(res.status);
        });
    });
  });
});
