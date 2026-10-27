import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import fs from 'node:fs';
import path from 'node:path';

const ajv = new Ajv2020({ allErrors: true, strict: false });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(addFormats as any)(ajv);

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateAgainstSchema(
  schemaPathOrObject: string | Record<string, unknown>,
  data: unknown
): ValidationResult {
  let schema: Record<string, unknown>;

  if (typeof schemaPathOrObject === 'string') {
    const fullPath = path.isAbsolute(schemaPathOrObject)
      ? schemaPathOrObject
      : path.resolve(schemaPathOrObject);
    const content = fs.readFileSync(fullPath, 'utf8');
    schema = JSON.parse(content);
  } else {
    schema = schemaPathOrObject;
  }

  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (valid) {
    return { valid: true, errors: [] };
  }

  const errors = (validate.errors || []).map((err) => {
    return `${err.instancePath || '/'}: ${err.message}`;
  });

  return { valid: false, errors };
}
