// backend/src/perfil/perfil.controller.ts
import { Controller, Get, Post, Put, Delete, Param, Body, Query, ParseUUIDPipe } from '@nestjs/common';
import { PerfilService } from './perfil.service';
import { Perfil } from '../models/perfil.model';

@Controller('perfiles')
export class PerfilController {
  constructor(private readonly perfilService: PerfilService) {}

  // Listado (opcionalmente filtrar por idaplicacion: ?idaplicacion=<uuid>)
  @Get()
  async findAll(@Query('idaplicacion') idaplicacion?: string): Promise<Perfil[]> {
    const all = await this.perfilService.findAll();
    // Si llega idaplicacion, filtramos en memoria (útil para dev; en prod se recomienda filtrar en la consulta)
    if (idaplicacion) {
      return all.filter((p) => p.idaplicacion === idaplicacion && (p as any).estado !== false);
    }
    return all.filter((p) => (p as any).estado !== false);
  }

  // Obtener uno por id
  @Get(':id')
  async findOne(@Param('id', new ParseUUIDPipe()) id: string): Promise<Perfil> {
    return this.perfilService.findOne(id);
  }

  // Crear
  @Post()
  async create(@Body() data: Partial<Perfil>): Promise<Perfil> {
    // Asegúrate de enviar usuariocreacion y fechacreacion desde el cliente o setearlos en el service
    return this.perfilService.create(data);
  }

  // Actualizar
  @Put(':id')
  async update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() data: Partial<Perfil>,
  ): Promise<Perfil> {
    retu
