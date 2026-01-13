export type Category = 
  | 'Mercado'
  | 'Restaurante'
  | 'Transporte'
  | 'Saúde'
  | 'Educação'
  | 'Lazer'
  | 'Contas'
  | 'Outros';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string; // ISO string
  note?: string;
}

export const CATEGORIES: { id: Category; label: string; color: string }[] = [
  { id: 'Mercado', label: 'Mercado', color: 'bg-brand-green' },
  { id: 'Restaurante', label: 'Restaurante', color: 'bg-brand-yellow' },
  { id: 'Transporte', label: 'Transporte', color: 'bg-brand-blue' },
  { id: 'Saúde', label: 'Saúde', color: 'bg-red-300' },
  { id: 'Educação', label: 'Educação', color: 'bg-indigo-300' },
  { id: 'Lazer', label: 'Lazer', color: 'bg-purple-300' },
  { id: 'Contas', label: 'Contas', color: 'bg-orange-300' },
  { id: 'Outros', label: 'Outros', color: 'bg-gray-300' },
];

