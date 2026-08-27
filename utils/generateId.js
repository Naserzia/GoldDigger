import crypto from "node:crypto";

export const generateId = () => {
  return crypto.randomUUID();
};
