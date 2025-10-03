import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Aplicacion } from '../models/aplicacion.model';
import { AplicacionService } from './aplicacion.service';
import { AplicacionController } from './aplicacion.controller';

@Module({
  imports: [SequelizeModule.forFeature([Aplicacion])],
  providers: [AplicacionService],
  controllers: [AplicacionController],
})
export class AplicacionModule {}

