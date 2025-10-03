import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { PerfilMenuService } from './perfilmenu.service';
import { PerfilMenu } from '../models/perfilmenu.model';

@Controller('perfilmenus')
export class PerfilMenuController {
  constructor(private readonly perfilMenuService: PerfilMenuService) {}

  @Get()
  findAll(): Promise<PerfilMenu[]> {
    return this.perfilMenuService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<PerfilMenu> {
    return this.perfilMenuService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<PerfilMenu>): Promise<PerfilMenu> {
    return this.perfilMenuService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<PerfilMenu>): Promise<PerfilMenu> {
    return this.perfilMenuService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.perfilMenuService.remove(id);
  }
}
