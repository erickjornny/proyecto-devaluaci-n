import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PerfilMenu } from '../models/perfilmenu.model';
import { PerfilMenuService } from './perfilmenu.service';
import { PerfilMenuController } from './perfilmenu.controller';

@Module({
  imports: [SequelizeModule.forFeature([PerfilMenu])],
  providers: [PerfilMenuService],
  controllers: [PerfilMenuController],
})
export class PerfilMenuModule {}
