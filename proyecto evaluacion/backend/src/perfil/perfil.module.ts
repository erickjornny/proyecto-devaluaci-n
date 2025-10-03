import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Perfil } from '../models/perfil.model';
import { PerfilService } from './perfil.service';
import { PerfilController } from './perfil.controller';

@Module({
  imports: [SequelizeModule.forFeature([Perfil])],
  providers: [PerfilService],
  controllers: [PerfilController],
})
export class PerfilModule {}
