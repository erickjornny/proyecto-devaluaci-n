import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Aplicacion } from '../models/aplicacion.model';

@Injectable()
export class AplicacionService {
  constructor(
    @InjectModel(Aplicacion)
    private aplicacionModel: typeof Aplicacion,
  ) {}

  async findAll(): Promise<Aplicacion[]> {
    return this.aplicacionModel.findAll();
  }

  async create(data: Partial<Aplicacion>): Promise<Aplicacion> {
    return this.aplicacionModel.create({ ...data, fechacreacion: new Date() });
  }
}
