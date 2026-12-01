import { IsIn, IsInt, IsNumber, Min } from 'class-validator';
import { ToQueryNumber } from '../common/query-number.transformer';

export class FineQueryDto {
  @ToQueryNumber()
  @IsNumber({}, { message: 'days ต้องเป็นตัวเลข' })
  @IsInt({ message: 'days ต้องเป็นจำนวนเต็ม' })
  @Min(0, { message: 'days ต้องไม่น้อยกว่า 0' })
  days!: number;

  @IsIn(['general', 'reserve', 'reference'], {
    message: 'type ต้องเป็น general, reserve หรือ reference',
  })
  type!: 'general' | 'reserve' | 'reference';
}
