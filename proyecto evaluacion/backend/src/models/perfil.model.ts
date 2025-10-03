import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Aplicacion } from './aplicacion.model';

@Table({
  tableName: 'perfil',
  timestamps: false, // ya manejamos manualmente fechas
})
export class Perfil extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  idperfil: string;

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
    type: DataType.DATE,
    allowNull: false,
  })
  fechacreacion: Date;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
  })
  usuariocreacion: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  fechaactualizacion: Date;

  @Column({
    type: DataType.STRING(100),
    allowNull: true,
  })
  usuarioactualizacion: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  })
  estado: boolean;
}
