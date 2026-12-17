// Real cleaning counts from the Online Retail Analysis case study (UCI Online Retail II).
// The removal counts overlap: one row can break several rules.
export const RAW = 1_067_371;
export const KEPT = 776_577;

export interface CleanRow {
  id: string;
  label: string;
  value: number;
  kind: 'raw' | 'rule' | 'kept';
}

export const cleaning: CleanRow[] = [
  { id: 'raw', label: 'Raw rows', value: RAW, kind: 'raw' },
  { id: 'no-id', label: 'No customer ID', value: 243_007, kind: 'rule' },
  { id: 'dupes', label: 'Duplicates', value: 34_335, kind: 'rule' },
  { id: 'returns', label: 'Returns, quantity ≤ 0', value: 22_950, kind: 'rule' },
  { id: 'cancelled', label: 'Cancelled invoices', value: 19_494, kind: 'rule' },
  { id: 'zero', label: 'Zero prices', value: 6_207, kind: 'rule' },
  { id: 'kept', label: 'Kept, 72.8%', value: KEPT, kind: 'kept' },
];

export const fmt = (n: number) => n.toLocaleString('en-US');
