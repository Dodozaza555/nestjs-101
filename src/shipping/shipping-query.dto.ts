import { IsIn, IsNumber, IsPositive } from 'class-validator';
import { ToQueryNumber } from '../common/query-number.transformer';

export class ShippingQueryDto {
  @ToQueryNumber()
  @IsNumber({}, { message: 'weight ต้องเป็นตัวเลข' })
  @IsPositive({ message: 'weight ต้องมากกว่า 0' })
  weight!: number;

  @IsIn(['bangkok', 'north', 'south'], {
    message: 'zone ต้องเป็น bangkok, north หรือ south',
  })
  zone!: 'bangkok' | 'north' | 'south';
}
