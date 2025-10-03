import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Aplicacion } from './models/aplicacion.model';
import { AplicacionModule } from './aplicacion/aplicacion.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',   // 👈 tu usuario de Postgres
      password: 'postgres',   // 👈 tu contraseña
      database: 'rolesdb',    // 👈 nombre de tu BD
      autoLoadModels: true,
      synchronize: true,      // 👈 crea las tablas automáticamente
      logging: false,
    }),
    SequelizeModule.forFeature([Aplicacion]),
    AplicacionModule,
  ],
})
export class AppModule {}
