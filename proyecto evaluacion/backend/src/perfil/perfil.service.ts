import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Perfil } from '../models/perfil.model';

@Injectable()
export class PerfilService {
  constructor(
    @InjectModel(Perfil)
    private perfilModel: typeof Perfil,
  ) {}

  async findAll(): Promise<Perfil[]> {
    return this.perfilModel.findAll();
  }

  async findOne(id: string): Promise<Perfil> {
    return this.perfilModel.findByPk(id);
  }

  async create(data: Partial<Perfil>): Promise<Perfil> {
    return this.perfilModel.create(data as Perfil);
  }

  async update(id: string, data: Partial<Perfil>): Promise<Perfil> {
    const perfil = await this.findOne(id);
    return perfil.update(data);
  }

  async remove(id: string): Promise<void> {
    const perfil = await this.findOne(id);
    await perfil.destroy();
  }
}
