import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Aplicacion } from './models/aplicacion.model';
import { Perfil } from './models/perfil.model';
import { Menu } from './models/menu.model';
import { PerfilMenu } from './models/perfilmenu.model';

import { AplicacionModule } from './aplicacion/aplicacion.module';
import { PerfilModule } from './perfil/perfil.module';
import { MenuModule } from './menu/menu.module';
import { PerfilmenuModule } from './perfilmenu/perfilmenu.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: +(process.env.DB_PORT || 5432),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'rolesdb',
      models: [Aplicacion, Perfil, Menu, PerfilMenu],
      autoLoadModels: true,
      synchronize: true, // solo desarrollo
      logging: false,
    }),
    AplicacionModule,
    PerfilModule,
    MenuModule,
    PerfilmenuModule,
  ],
})
export class AppModule {}
