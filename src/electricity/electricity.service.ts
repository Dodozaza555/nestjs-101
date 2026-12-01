import { Injectable } from '@nestjs/common';
import { roundMoney } from '../common/round-money';
import { ElectricityQueryDto } from './electricity-query.dto';

@Injectable()
export class ElectricityService {
  calculate(query: ElectricityQueryDto) {
    const firstTierUnits = Math.min(query.units, 150);
    const secondTierUnits = Math.max(0, query.units - 150);
    const energyCharge = firstTierUnits * 3 + secondTierUnits * 4;
    const serviceCharge = query.type === 'residential' ? 40 : 90;

    return {
      units: query.units,
      type: query.type,
      energyCharge: roundMoney(energyCharge),
      serviceCharge: roundMoney(serviceCharge),
      total: roundMoney(energyCharge + serviceCharge),
    };
  }
}
