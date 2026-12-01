import { INestApplication, ValidationPipe, BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';

describe('Episode 6 calculator APIs', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
        exceptionFactory: (errors) => {
          const messages = errors.flatMap((error) =>
            Object.values(error.constraints ?? {}),
          );
          return new BadRequestException(
            messages.join('; ') || 'ข้อมูลไม่ถูกต้อง',
          );
        },
      }),
    );
    await app.listen(0);
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns the assignment examples from all three endpoints', async () => {
    const baseUrl = getBaseUrl();
    const responses = await Promise.all([
      fetch(`${baseUrl}/shipping?weight=2.5&zone=north`),
      fetch(`${baseUrl}/fine?days=8&type=general`),
      fetch(`${baseUrl}/electricity?units=200&type=residential`),
    ]);

    expect(responses.map((response) => response.status)).toEqual([
      200, 200, 200,
    ]);
    expect(
      await Promise.all(responses.map((response) => response.json())),
    ).toEqual([
      { weight: 2.5, zone: 'north', baseFee: 86, zoneFee: 10, total: 96 },
      {
        days: 8,
        type: 'general',
        chargeableDays: 5,
        rate: 5,
        total: 25,
      },
      {
        units: 200,
        type: 'residential',
        energyCharge: 650,
        serviceCharge: 40,
        total: 690,
      },
    ]);
  });

  it.each([
    '/shipping?weight=-1&zone=north',
    '/shipping?zone=north',
    '/shipping?weight=2&zone=mars',
    '/fine?days=-3&type=general',
    '/fine?days=5&type=magazine',
    '/electricity?units=abc&type=residential',
    '/electricity?units=100&type=factory',
  ])('returns 400 for invalid query: %s', async (path) => {
    const response = await fetch(`${getBaseUrl()}${path}`);

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      statusCode: 400,
    });
  });

  function getBaseUrl() {
    const address = app.getHttpServer().address();
    if (!address || typeof address === 'string') {
      throw new Error('Test server is not listening on a TCP port');
    }

    return `http://127.0.0.1:${address.port}`;
  }
});
