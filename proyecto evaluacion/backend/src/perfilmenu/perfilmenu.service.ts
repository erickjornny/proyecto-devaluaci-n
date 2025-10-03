import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { PerfilMenu } from '../models/perfilmenu.model';

@Injectable()
export class PerfilMenuService {
  constructor(
    @InjectModel(PerfilMenu)
    private perfilMenuModel: typeof PerfilMenu,
  ) {}

  async findAll(): Promise<PerfilMenu[]> {
    return this.perfilMenuModel.findAll({ include: { all: true } });
  }

  async findOne(id: string): Promise<PerfilMenu> {
    return this.perfilMenuModel.findByPk(id, { include: { all: true } });
  }

  async create(data: Partial<PerfilMenu>): Promise<PerfilMenu> {
    return this.perfilMenuModel.create(data as PerfilMenu);
  }

  async update(id: string, data: Partial<PerfilMenu>): Promise<PerfilMenu> {
    const perfilMenu = await this.findOne(id);
    return perfilMenu.update(data);
  }

  async remove(id: string): Promise<void> {
    const perfilMenu = await this.findOne(id);
    await perfilMenu.destroy();
  }
}
