export const SQLITE_SCHEMA_PATH = './schema.sql';
export interface LocalStoreConfig {
  dbName: string;
  storageMode: 'sqlite' | 'indexedDB' | 'localStorage';
}
