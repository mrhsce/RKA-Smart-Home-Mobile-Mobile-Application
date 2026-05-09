import React from 'react';
import images from '../../assets/images';
import { Image, StyleSheet, Text, View } from 'react-native';

export default (props) => {
  const { message = 'در حال دریافت اطلاعات، لطفا صبور باشید...', transparent = false } = props;
  return (
    <View style={[styles.container]}>
      <Text style={[styles.text, { color: transparent ? 'white' : 'black' }]}>{message}</Text>
      <Image source={images.loading} style={styles.image} />
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    fontFamily: 'Bold',
    textAlign: 'center',
    marginTop: 100,
    marginBottom: 50,
  },
  container: {
    flex: 1,
    alignItems: 'center',
  },
  image: { width: 200, height: 200 },
});
