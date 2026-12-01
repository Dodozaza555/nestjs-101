import { ShippingService } from './shipping.service';

describe('ShippingService', () => {
  const service = new ShippingService();

  it('calculates the fee and rounds partial extra kilograms up', () => {
    expect(service.calculate({ weight: 2.5, zone: 'north' })).toEqual({
      weight: 2.5,
      zone: 'north',
      baseFee: 86,
      zoneFee: 10,
      total: 96,
    });
  });
});
