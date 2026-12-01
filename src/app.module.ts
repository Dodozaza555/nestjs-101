import { Module } from '@nestjs/common';
import { ElectricityModule } from './electricity/electricity.module';
import { FineModule } from './fine/fine.module';
import { ShippingModule } from './shipping/shipping.module';

@Module({
  imports: [ShippingModule, FineModule, ElectricityModule],
})
export class AppModule {}
