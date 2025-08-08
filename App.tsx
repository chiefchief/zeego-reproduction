import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { Menu } from './src/components/Menu/Menu';
import { useState } from 'react';
import { MenuItem } from './src/components/Menu/types';

const menuData: MenuItem[] = [
  { id: 'one', title: 'one' },
  { id: 'two', title: 'two' },
  { id: 'three', title: 'three' },
  { id: 'four', title: 'four' },
  { id: 'five', title: 'five' },
  { id: 'six', title: 'six' },
  { id: 'seven', title: 'seven' },
];

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [selectedMenuItem, setSelectedMenuItem] = useState<
    MenuItem | undefined
  >(undefined);

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <Menu
        value={selectedMenuItem}
        data={menuData}
        onPress={setSelectedMenuItem}
        placeholder="Select option"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
