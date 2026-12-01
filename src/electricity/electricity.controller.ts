import { Controller, Get, Query } from '@nestjs/common';
import { ElectricityQueryDto } from './electricity-query.dto';
import { ElectricityService } from './electricity.service';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  calculate(@Query() query: ElectricityQueryDto) {
    return this.electricityService.calculate(query);
  }
}
