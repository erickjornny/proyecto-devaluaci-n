import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Menu } from '../models/menu.model';

@Injectable()
export class MenuService {
  constructor(
    @InjectModel(Menu)
    private menuModel: typeof Menu,
  ) {}

  async findAll(): Promise<Menu[]> {
    return this.menuModel.findAll();
  }

  async findOne(id: string): Promise<Menu> {
    return this.menuModel.findByPk(id);
  }

  async create(data: Partial<Menu>): Promise<Menu> {
    return this.menuModel.create(data as Menu);
  }

  async update(id: string, data: Partial<Menu>): Promise<Menu> {
    const menu = await this.findOne(id);
    return menu.update(data);
  }

  async remove(id: string): Promise<void> {
    const menu = await this.findOne(id);
    await menu.destroy();
  }
}
