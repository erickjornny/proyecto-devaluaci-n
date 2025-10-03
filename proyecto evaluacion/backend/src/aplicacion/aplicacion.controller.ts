import { Controller, Get, Post, Body } from '@nestjs/common';
import { AplicacionService } from './aplicacion.service';
import { Aplicacion } from '../models/aplicacion.model';

@Controller('aplicaciones')
export class AplicacionController {
  constructor(private readonly aplicacionService: AplicacionService) {}

  @Get()
  async findAll(): Promise<Aplicacion[]> {
    return this.aplicacionService.findAll();
  }

  @Post()
  async create(@Body() data: Partial<Aplicacion>): Promise<Aplicacion> {
    return this.aplicacionService.create(data);
  }
}
