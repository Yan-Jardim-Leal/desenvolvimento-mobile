import { Tone } from '../theme/colors';

export const roleLabels: Record<string, string> = { admin: 'Administrador', farmer: 'Agricultor', operator: 'Operador' };

export const roleTones: Record<string, Tone> = { admin: 'earth', farmer: 'success', operator: 'info' };

export const taskStatusLabels: Record<string, string> = { pending: 'Pendente', in_progress: 'Em curso', done: 'Concluída' };

export const taskStatusTones: Record<string, Tone> = { pending: 'warning', in_progress: 'info', done: 'success' };

export const plantStatusTones: Record<string, Tone> = {
  Semeada: 'info',
  Crescimento: 'success',
  Floração: 'warning',
  Pronta: 'warning',
  Pousio: 'neutral',
};

export const cropColors: Record<string, string> = {
  Batata: '#E0B44C',
  Cebola: '#8E6BBF',
  Cenoura: '#E07B3C',
  Alface: '#5BA35B',
  Tomate: '#C94F4F',
  'Em pousio': '#C9C4B5',
};

export const taskIcons: Record<string, string> = {
  Regar: 'water-outline',
  Semear: 'seed-outline',
  Colher: 'basket-outline',
  'Colocar adubo': 'sprout-outline',
};
