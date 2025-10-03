import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { MenuService } from './menu.service';
import { Menu } from '../models/menu.model';

@Controller('menus')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Get()
  findAll(): Promise<Menu[]> {
    return this.menuService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Menu> {
    return this.menuService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Menu>): Promise<Menu> {
    return this.menuService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Menu>): Promise<Menu> {
    return this.menuService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.menuService.remove(id);
  }
}
