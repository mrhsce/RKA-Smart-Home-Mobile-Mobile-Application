import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';
import { Icon } from '../index';
import { Input } from 'react-native-elements';
import { COLOR_PRIMARY } from '../../constants/colors';
import Button from './Button';

const Component = ({ mobile, disabled, loading, onChange, onConfirm, onSwitchLogin }) => (
  <View style={styles.container}>
    <Text style={styles.enterButton}>ورود با رمز یک‌بارمصرف</Text>
    <Text style={styles.mobileNumber}>شماره موبایل</Text>

    <Input
      inputStyle={styles.textInput}
      onChangeText={onChange}
      value={mobile}
      placeholder='09120000000'
      rightIcon={<Icon name='phone_enabled' size={30} color={COLOR_PRIMARY}></Icon>}
      keyboardType='numeric'
      maxLength={11}
    />
    <Button
      title={'ارسال رمز یک‌بارمصرف'}
      style={styles.okButton}
      textStyle={{ fontSize: 20 }}
      onPress={onConfirm}
      disabled={disabled || loading}
    />

    <Button title={'ورود با رمز عبور'} style={styles.switchButton} onPress={onSwitchLogin} />
  </View>
);

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(Component);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 30,
  },
  mobileNumber: { fontSize: 14, fontFamily: 'Bold', alignSelf: 'flex-start' },
  textInput: {
    marginEnd: 14,
    fontFamily: 'Bold',
    fontWeight: 'normal',
    fontSize: 26,
    letterSpacing: 8,
  },
  enterButton: { fontSize: 20, marginBottom: 30 },
  okButton: {
    alignItems: 'center',
    textAlign: 'center',
    width: '100%',
    borderRadius: 15,
  },
  switchButton: {
    marginTop: 25,
    alignItems: 'center',
    textAlign: 'center',
    width: '70%',
    borderRadius: 15,
    paddingVertical: 5,
  },
});
