import { ElectricityService } from './electricity.service';

describe('ElectricityService', () => {
  const service = new ElectricityService();

  it('calculates progressive energy charges and service charges', () => {
    expect(
      service.calculate({ units: 200, type: 'residential' }),
    ).toEqual({
      units: 200,
      type: 'residential',
      energyCharge: 650,
      serviceCharge: 40,
      total: 690,
    });
  });

  it('charges the service fee when usage is zero', () => {
    expect(service.calculate({ units: 0, type: 'residential' }).total).toBe(40);
  });
});
