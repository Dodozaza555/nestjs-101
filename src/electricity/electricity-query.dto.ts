import { IsIn, IsInt, IsNumber, Min } from 'class-validator';
import { ToQueryNumber } from '../common/query-number.transformer';

export class ElectricityQueryDto {
  @ToQueryNumber()
  @IsNumber({}, { message: 'units ต้องเป็นตัวเลข' })
  @IsInt({ message: 'units ต้องเป็นจำนวนเต็ม' })
  @Min(0, { message: 'units ต้องไม่น้อยกว่า 0' })
  units!: number;

  @IsIn(['residential', 'business'], {
    message: 'type ต้องเป็น residential หรือ business',
  })
  type!: 'residential' | 'business';
}
