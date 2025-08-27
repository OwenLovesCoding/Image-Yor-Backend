
import { DataSource } from 'typeorm';

export const databaseProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '54321owen',
        database: 'vee-image',
        entities: [
            __dirname + '/../**/*.entity.ts',
        ],
        synchronize: true,
      });

      return dataSource.initialize();
    },
  },
];
