import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import ParentControl from './components/ParentControl';

const App = (): React.JSX.Element => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f6fb" />
      <ParentControl />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
});

export default App;
