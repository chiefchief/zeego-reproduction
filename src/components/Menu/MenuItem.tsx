import React from 'react';
import * as DropdownMenu from 'zeego/dropdown-menu';

import { MenuGroup, MenuItem } from './types';

type MenuItemProps = {
  item: MenuItem | MenuGroup;
  onPress?: (item: MenuItem) => void;
  selectedIds: string[];
};

export const renderMenuItem = ({
  item,
  onPress,
  selectedIds,
}: MenuItemProps) => {
  if ('data' in item) {
    return (
      <DropdownMenu.Group key={item.id}>
        {item.title ? (
          <DropdownMenu.Label>{item.title}</DropdownMenu.Label>
        ) : null}
        {item.data.map(element =>
          renderMenuItem({ item: element, onPress, selectedIds }),
        )}
      </DropdownMenu.Group>
    );
  }

  return (
    <DropdownMenu.CheckboxItem
      key={item.id}
      onSelect={() => onPress?.(item)}
      value={selectedIds.includes(item.id)}
    >
      <DropdownMenu.ItemTitle>{item.title}</DropdownMenu.ItemTitle>
      {item.subtitle ? (
        <DropdownMenu.ItemSubtitle>{item.subtitle}</DropdownMenu.ItemSubtitle>
      ) : null}
    </DropdownMenu.CheckboxItem>
  );
};
