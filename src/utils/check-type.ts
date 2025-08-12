export const isArray = Array.isArray;
export const toRawType = (value: unknown) => Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;
export const isPlainObject = (value: unknown): value is object => toRawType(value) === 'object';
export const hasOwn = <T extends object>(obj: T, key: PropertyKey): key is keyof T =>
  Object.prototype.hasOwnProperty.call(obj, key);
