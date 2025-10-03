import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Menu } from '../models/menu.model';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';

@Module({
  imports: [SequelizeModule.forFeature([Menu])],
  providers: [MenuService],
  controllers: [MenuController],
})
export class MenuModule {}
