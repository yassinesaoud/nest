import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehiculesController } from './vehicules.controller';
import { VehiculesService } from './vehicules.service';
import { Vehicule } from '../model/vehicule.model';
import { VehiculesGateway } from './vehicules.gateway';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vehicule]),
  ],
  controllers: [VehiculesController],
  providers: [VehiculesService, VehiculesGateway],
  exports: [VehiculesService]
})
export class VehiculesModule {}
