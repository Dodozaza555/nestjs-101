import { FineService } from './fine.service';

describe('FineService', () => {
  const service = new FineService();

  it('does not charge for the first three days', () => {
    expect(service.calculate({ days: 2, type: 'general' })).toMatchObject({
      chargeableDays: 0,
      total: 0,
    });
  });

  it('charges only overdue days and caps the fine at 500 baht', () => {
    expect(service.calculate({ days: 10, type: 'reserve' })).toMatchObject({
      chargeableDays: 7,
      rate: 20,
      total: 140,
    });
    expect(service.calculate({ days: 60, type: 'reference' }).total).toBe(500);
  });
});
