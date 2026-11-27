import * as migration_20261127_094534_initial from './20261127_094534_initial';

export const migrations = [
  {
    up: migration_20261127_094534_initial.up,
    down: migration_20261127_094534_initial.down,
    name: '20261127_094534_initial'
  },
];
