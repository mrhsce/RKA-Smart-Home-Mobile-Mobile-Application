import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';
import { Icon } from '../index';
import { Input } from 'react-native-elements';
import { COLOR_PRIMARY } from '../../constants/colors';
import Timer from 'react-compound-timer';
import Button from './Button';
import { OTP_RESEND_TIMEOUT } from '../../constants/constants';

const Component = ({
  disabled,
  disabledResend,
  loading,
  onChange,
  onTimerFinished,
  resendToken,
  authVerifyToken,
  changeNumber,
}) => (
  <View style={styles.container}>
    <Text style={styles.enterButton}>ورود با رمز یک‌بارمصرف</Text>
    <Text style={styles.mobileNumber}>رمز یک‌بار‌ مصرف</Text>

    <Input
      textContentType='oneTimeCode'
      inputStyle={styles.textInput}
      onChangeText={onChange}
      placeholder='______'
      rightIcon={<Icon name='message-text-outline' size={30} color={COLOR_PRIMARY}></Icon>}
      keyboardType='numeric'
      maxLength={6}
      autoFocus
    />

    <View style={styles.buttonView}>
      <Timer
        initialTime={OTP_RESEND_TIMEOUT}
        direction='backward'
        checkpoints={[
          {
            time: 0,
            callback: onTimerFinished,
          },
        ]}
      >
        {({ start, reset }) => (
          <Button
            title='ارسال مجدد'
            disabled={disabledResend}
            onPress={() => {
              resendToken();
              reset();
              start();
            }}
            style={styles.resentBtn}
          >
            {disabledResend && (
              <Text style={{ color: disabledResend ? '#aaa' : '#fff', width: 25 }}>
                <Timer.Seconds />
              </Text>
            )}
          </Button>
        )}
      </Timer>
      <Button title='تغییر شماره' onPress={changeNumber} style={styles.changeNumberBtn} />
    </View>

    <Button
      title={'بررسی کد'}
      style={styles.okButton}
      textStyle={{ fontSize: 20 }}
      onPress={authVerifyToken}
      disabled={disabled || loading}
    />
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
    marginEnd: 65,
    fontFamily: 'Bold',
    fontWeight: 'normal',
    fontSize: 26,
    letterSpacing: 8,
  },
  changeNumberBtn: { marginHorizontal: 10, color: '#ffffff' },
  resentBtn: { marginHorizontal: 5, color: '#ffffff' },
  enterButton: { fontSize: 20, marginBottom: 30 },
  okButton: {
    alignItems: 'center',
    textAlign: 'center',
    width: '100%',
    borderRadius: 15,
  },
  buttonView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
});
