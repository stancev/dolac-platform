import * as migration_20261127_094534_initial from './20261127_094534_initial';
import * as migration_20261127_183740_add_s3_storage from './20261127_183740_add_s3_storage';

export const migrations = [
  {
    up: migration_20261127_094534_initial.up,
    down: migration_20261127_094534_initial.down,
    name: '20261127_094534_initial',
  },
  {
    up: migration_20261127_183740_add_s3_storage.up,
    down: migration_20261127_183740_add_s3_storage.down,
    name: '20261127_183740_add_s3_storage'
  },
];
