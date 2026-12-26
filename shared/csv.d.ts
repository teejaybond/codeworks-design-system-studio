export type ImportField = { key: string; label: string; required?: boolean };
export function parseCsv(text: string, maxRows?: number): { headers: string[]; rows: string[][] };
export function mapCsvRows(rows: string[][], fields: ImportField[], mapping: Record<string, string>): Record<string, string>[];
export function mappingError(fields: ImportField[], mapping: Record<string, string>): string;
