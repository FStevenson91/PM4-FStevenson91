import { registerAs } from "@nestjs/config";
import { config as dotenvconfig } from "dotenv";
import { DataSource, DataSourceOptions } from "typeorm";

dotenvconfig({ path: '.development.env' });

const config = {
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dropSchema: false,
    synchronize: false,
    logging: true,
    autoLoadEntities: true,
    entities: ['dist/**/*.entity{.ts,.js}'],
    migrations: ['dist/migrations/*{.ts,.js}']
};

export default registerAs( 'typeorm', ()=> config );


export const connectionSource = new DataSource(config as DataSourceOptions); 
