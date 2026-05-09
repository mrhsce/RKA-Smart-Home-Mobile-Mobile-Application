import React from 'react';
import { StyleSheet, View, TouchableOpacity, ActivityIndicator, Text } from 'react-native';
import {
  COLOR_PRIMARY,
  COLOR_PRIMARY_MORE_LIGHT,
  COLOR_PRIMARY_WHITE,
} from '../../constants/colors';

export default ({ children, title, onPress, disabled, style, textStyle, loading }) => {
  const base = !disabled
    ? { ...styles.base, ...style }
    : { ...styles.base, ...styles.baseDisable, ...style };
  const text = !disabled
    ? { ...styles.text, ...textStyle }
    : { ...styles.text, ...styles.textDisable, ...textStyle };
  return (
    <TouchableOpacity onPress={onPress} style={base} disabled={disabled}>
      <View style={styles.container}>
        {children}
        <Text style={text}>{title}</Text>
        {loading && <ActivityIndicator animating={loading} />}
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  base: {
    fontSize: 16,
    borderRadius: 20,
    backgroundColor: COLOR_PRIMARY,
    paddingHorizontal: 20,
    paddingVertical: 5,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  baseDisable: {
    backgroundColor: COLOR_PRIMARY_MORE_LIGHT,
  },
  text: { color: '#fff', paddingBottom: 5, paddingHorizontal: 5 },
  textDisable: { color: '#aaa', paddingBottom: 5, paddingHorizontal: 5 },
});
