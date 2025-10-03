import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Aplicacion } from './aplicacion.model';

@Table({
  tableName: 'menu',
  timestamps: false,
})
export class Menu extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  idmenu: string;

  @ForeignKey(() => Aplicacion)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  idaplicacion: string;

  @BelongsTo(() => Aplicacion)
  aplicacion: Aplicacion;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  descripcion: string;

  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  menupadre: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  icono:
