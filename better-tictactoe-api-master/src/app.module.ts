import { Module } from '@nestjs/common';
import { InfoModule } from './info/info.module';
import { ValidateModule } from './validate/validate.module';
@Module({
  imports: [InfoModule,ValidateModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
