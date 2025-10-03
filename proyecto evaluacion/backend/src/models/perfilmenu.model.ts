import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Perfil } from './perfil.model';
import { Menu } from './menu.model';
import { Aplicacion } from './aplicacion.model';

@Table({ tableName: 'perfilmenu', timestamps: true, createdAt: 'fechacreacion', updatedAt: 'fechaactualizacion' })
export class PerfilMenu extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID })
  idperfilmenu: string;

  @ForeignKey(() => Menu)
  @Column({ type: DataType.UUID, allowNull: true })
  idmenu?: string;

  @ForeignKey(() => Perfil)
  @Column({ type: DataType.UUID, allowNull: true })
  idperfil?: string;

  @ForeignKey(() => Aplicacion)
  @Column({ type: DataType.UUID, allowNull: true })
  idaplicacion?: string;

  @BelongsTo(() => Menu, 'idmenu')
  menu?: Menu;

  @BelongsTo(() => Perfil, 'idperfil')
  perfil?: Perfil;

  @Column({ type: DataType.STRING(100), allowNull: false })
  usuariocreacion: string;

  @Column({ type: DataType.BOOLEAN, defaultValue: true })
  estado: boolean;
}
