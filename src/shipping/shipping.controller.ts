import { Controller, Get, Query } from '@nestjs/common';
import { ShippingQueryDto } from './shipping-query.dto';
import { ShippingService } from './shipping.service';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  calculate(@Query() query: ShippingQueryDto) {
    return this.shippingService.calculate(query);
  }
}
