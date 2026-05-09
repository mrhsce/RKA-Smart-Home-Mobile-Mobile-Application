import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';
import { Input } from 'react-native-elements';
import { COLOR_PRIMARY } from '../../constants/colors';
import Button from './Button';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Component = ({
  username,
  password,
  loading,
  onChangeUsername,
  onChangePassword,
  onConfirm,
  onSwitchLogin,
}) => (
  <View style={styles.container}>
    <Text style={styles.enterButton}>ورود با رمز عبور</Text>
    <Text style={styles.mobileNumber}>نام کاربری</Text>
    <Input
      inputStyle={styles.textInput}
      onChangeText={onChangeUsername}
      value={username}
      placeholder='لطفا وارد نمایید'
      rightIcon={<FontAwesome name='user' size={30} color={COLOR_PRIMARY}></FontAwesome>}
    />
    <Text style={styles.mobileNumber}>رمز عبور</Text>
    <Input
      inputStyle={styles.textInput}
      onChangeText={onChangePassword}
      value={password}
      placeholder='****'
      rightIcon={<FontAwesome name='lock' size={30} color={COLOR_PRIMARY}></FontAwesome>}
    />
    <Button
      title={'ورود'}
      style={styles.okButton}
      textStyle={{ fontSize: 20 }}
      onPress={onConfirm}
      disabled={!username || !password || loading}
    />

    <Button title={'ورود با رمز یک‌بارمصرف'} style={styles.switchButton} onPress={onSwitchLogin} />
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
    fontSize: 18,
    textAlign: 'right',
  },
  enterButton: { fontSize: 20, marginBottom: 10 },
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
