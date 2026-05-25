function isObjectIdLike(value) {
  return Boolean(
    value &&
      typeof value === "object" &&
      (value?._bsontype === "ObjectId" || typeof value.toHexString === "function"),
  );
}

function normalizeObject(value) {
  if (!value || typeof value !== "object") {
    return value;
  }

  if (typeof value.toObject === "function") {
    return value.toObject();
  }

  return value;
}

export function toSerializable(value) {
  if (value == null) {
    return value;
  }

  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof Buffer !== "undefined" && Buffer.isBuffer(value)) {
    return value.toString("base64");
  }

  if (Array.isArray(value)) {
    return value.map((item) => toSerializable(item));
  }

  if (isObjectIdLike(value)) {
    return value.toString();
  }

  const normalized = normalizeObject(value);

  if (!normalized || typeof normalized !== "object") {
    return normalized;
  }

  const result = {};

  for (const [key, item] of Object.entries(normalized)) {
    result[key] = toSerializable(item);
  }

  return result;
}
