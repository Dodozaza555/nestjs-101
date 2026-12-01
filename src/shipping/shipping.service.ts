import { Injectable } from '@nestjs/common';
import { roundMoney } from '../common/round-money';
import { ShippingQueryDto } from './shipping-query.dto';

@Injectable()
export class ShippingService {
  calculate(query: ShippingQueryDto) {
    const baseFee =
      50 + Math.ceil(Math.max(0, query.weight - 1)) * 18;
    const zoneFees = { bangkok: 0, north: 10, south: 25 };
    const zoneFee = zoneFees[query.zone];

    return {
      weight: query.weight,
      zone: query.zone,
      baseFee: roundMoney(baseFee),
      zoneFee: roundMoney(zoneFee),
      total: roundMoney(baseFee + zoneFee),
    };
  }
}
