import { Injectable } from '@nestjs/common';
import { roundMoney } from '../common/round-money';
import { FineQueryDto } from './fine-query.dto';

@Injectable()
export class FineService {
  calculate(query: FineQueryDto) {
    const freeDays = 3;
    const chargeableDays = Math.max(0, query.days - freeDays);
    const rates = { general: 5, reserve: 20, reference: 50 };
    const rate = rates[query.type];
    const total = Math.min(chargeableDays * rate, 500);

    return {
      days: query.days,
      type: query.type,
      chargeableDays,
      rate,
      total: roundMoney(total),
    };
  }
}
