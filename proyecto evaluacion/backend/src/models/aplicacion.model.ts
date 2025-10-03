import { Table, Column, Model, DataType, PrimaryKey, Default } from 'sequelize-typescript';

@Table({ tableName: 'aplicacion', timestamps: false })
export class Aplicacion extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID })
  idaplicacion: string;

  @Column({ type: DataType.STRING })
  descripcion: string;

  @Column({ type: DataType.DATE })
  fechacreacion: Date;

  @Column({ type: DataType.STRING })
  usuariocreacion: string;

  @Column({ type: DataType.DATE, allowNull: true })
  fechaactualizacion: Date;

  @Column({ type: DataType.STRING, allowNull: true })
  usuarioactualizacion: string;

  @Default(true)
  @Column({ type: DataType.BOOLEAN })
  estado: boolean;
}
