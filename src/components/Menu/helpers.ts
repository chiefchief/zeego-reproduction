import { MenuItem } from './types';

export const menuNoneId = 'menu-none-id';
export const menuEmptyId = 'menu-empty-id';

export const getEmptyMenuItem = (): MenuItem => {
  return { id: menuEmptyId, title: 'No data' };
};

export const getSelectedIds = (
  value?: MenuItem | MenuItem[] | string | string[],
): string[] => {
  if (!value) {
    return [];
  }
  const valuesList = Array.isArray(value) ? value : [value];

  return valuesList
    .map(item =>
      typeof item === 'string'
        ? item
        : typeof item.id === 'string'
        ? item.id
        : null,
    )
    .filter((id): id is string => id !== null);
};

export const getTitle = (itemsList: MenuItem[], ids: string[]): string => {
  const idSet = new Set(ids);
  return itemsList
    .filter(item => idSet.has(item.id))
    .map(item => item.title)
    .join(', ');
};
