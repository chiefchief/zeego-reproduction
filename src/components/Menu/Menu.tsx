import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as DropdownMenu from 'zeego/dropdown-menu';

import {
  getEmptyMenuItem,
  getSelectedIds,
  getTitle,
  menuEmptyId,
} from './helpers';
import { MenuGroup, MenuItem } from './types';
import { renderMenuItem } from './MenuItem';

type MenuProps = {
  data?: (MenuItem | MenuGroup)[];
  /** possible just id */
  value?: MenuItem | MenuItem[] | string;
  onPress?: (item: MenuItem) => void;

  placeholder?: string;
};

export const Menu = memo<MenuProps>(({ data, onPress, placeholder, value }) => {
  const resData = useMemo(() => {
    if (data?.length) {
      return data;
    }
    return [getEmptyMenuItem()];
  }, [data]);

  const selectedIds = useMemo(() => getSelectedIds(value), [value]);
  const flattenList = useMemo(
    () =>
      (resData || []).flatMap(item => ('data' in item ? item.data : [item])),
    [resData],
  );
  const title = useMemo(
    () => getTitle(flattenList, selectedIds),
    [flattenList, selectedIds],
  );

  const onPressItem = useCallback(
    (item: MenuItem) => {
      if (item.id !== menuEmptyId) {
        onPress?.(item);
      }
    },
    [onPress],
  );

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        <View>
          <Text style={styles.text} numberOfLines={1} ellipsizeMode={'tail'}>
            {title || placeholder || ''}
          </Text>
        </View>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        {resData.map(item =>
          renderMenuItem({ item, onPress: onPressItem, selectedIds }),
        )}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
});

const styles = StyleSheet.create({
  text: {
    flex: 1,
  },
});
