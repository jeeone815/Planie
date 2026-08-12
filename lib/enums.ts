// Since SQLite doesn't support Prisma enums, we define them here manually.
// These match the values used across all action files.

export const ACTION = {
  CREATE: "CREATE",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
} as const;

export type ACTION = (typeof ACTION)[keyof typeof ACTION];

export const ENTITY_TYPE = {
  BOARD: "BOARD",
  LIST: "LIST",
  CARD: "CARD",
} as const;

export type ENTITY_TYPE = (typeof ENTITY_TYPE)[keyof typeof ENTITY_TYPE];
