import { Controller, Get, Query } from '@nestjs/common';
import { FineQueryDto } from './fine-query.dto';
import { FineService } from './fine.service';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculate(@Query() query: FineQueryDto) {
    return this.fineService.calculate(query);
  }
}
