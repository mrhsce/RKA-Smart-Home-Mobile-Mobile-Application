import React, { useState, useEffect } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { ToastCard, Loading } from '../components';
import * as actions from '../store/actions';
import {
  AuthNumberInput,
  AuthOTPInput,
  AuthRulesModal,
  AuthUserPassInput,
} from '../components/auth';
import { COLOR_PRIMARY, COLOR_PRIMARY_MOST_LIGHT, COLOR_PRIMARY_WHITE } from '../constants/colors';
import images from '../../assets/images';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const { height } = Dimensions.get('window');

const Auth = ({
  oauth,
  loading,
  authVerifyToken,
  userLogin,
  changeNumber,
  step,
  toastVisible,
  toastType,
  toastTitle,
  toastMessage,
  hideToast,
}) => {
  const [username, setUsername] = useState(null);
  const [password, setPassword] = useState(null);
  const [mobile, setMobile] = useState(null);
  const [loginByOTP, setLoginByOTP] = useState(true);
  const [code, setCode] = useState(null);
  const [showSnake, setShowSnake] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [disabled1, setDisabled1] = useState(true);
  const [disabledResend, setDisabledResend] = useState(true);

  const onChange = (value) => {
    value && value.length === 11 ? setDisabled(false) : setDisabled(true);
    setMobile(value);
  };

  const onSwitchLogin = () => {
    setLoginByOTP(!loginByOTP);
  };

  const onUsernameChange = (value) => {
    setUsername(value);
  };

  const onPasswordChange = (value) => {
    setPassword(value);
  };

  const onChangeCode = (value) => {
    value && value.length === 6 ? setDisabled1(false) : setDisabled1(true);
    setCode(value);
  };

  const onNumberConfirm = () => {
    oauth(mobile);
  };

  const toggleModal = () => {
    setShowSnake(!showSnake);
  };

  const resendToken = () => {
    oauth(mobile);
    setDisabledResend(true);
  };

  return (
    <View style={styles.main}>
      {loading ? (
        <View style={{ height: height - 100 }}>
          <Loading />
        </View>
      ) : (
        <KeyboardAwareScrollView style={{ flex: 1 }}>
          <View style={{ alignItems: 'center', marginTop: 30, marginBottom: 30 }}>
            <Image
              resizeMode='contain'
              source={images.rka_logo}
              style={{ height: 40, alignSelf: 'center' }}
            />
            <Text style={{ color: COLOR_PRIMARY, fontSize: 18 }}>SMART HOME</Text>
            <Image
              resizeMode='contain'
              source={images.login_logo}
              style={{ alignSelf: 'center', flex: 1, height: 100 }}
            />
          </View>

          {loginByOTP ? (
            <>
              {step === 0 && (
                <AuthNumberInput
                  mobile={mobile}
                  disabled={disabled}
                  loading={loading}
                  onSwitchLogin={onSwitchLogin}
                  onChange={onChange}
                  onConfirm={onNumberConfirm}
                />
              )}
              {step === 1 && (
                <AuthOTPInput
                  disabled={disabled1}
                  loading={loading}
                  disabledResend={disabledResend}
                  onChange={onChangeCode}
                  onTimerFinished={() => setDisabledResend(false)}
                  resendToken={resendToken}
                  authVerifyToken={() => authVerifyToken(mobile, code)}
                  changeNumber={changeNumber}
                />
              )}
            </>
          ) : (
            <AuthUserPassInput
              username={username}
              password={password}
              loading={loading}
              onChangeUsername={onUsernameChange}
              onChangePassword={onPasswordChange}
              onSwitchLogin={onSwitchLogin}
              onConfirm={() => userLogin(username, password)}
            />
          )}
          <TouchableOpacity onPress={toggleModal} style={styles.container}>
            <Text style={styles.textInput}>تمام اطلاعات شما با توجه به </Text>
            <Text style={styles.textInputLink}> قوانین و مقررات </Text>
            <Text style={styles.textInput}>محفوظ خواهد ماند </Text>
          </TouchableOpacity>
        </KeyboardAwareScrollView>
      )}
      <AuthRulesModal isVisible={showSnake} toggleModal={toggleModal} />

      <ToastCard
        visible={toastVisible}
        type={toastType}
        title={toastTitle}
        message={toastMessage}
        onClose={hideToast}
      />
    </View>
  );
};

const mapStateToProps = (state) => {
  return {
    loading: state.auth.loading,
    error: state.auth.error,
    step: state.auth.step,

    toastVisible: state.loading.toastVisible,
    toastType: state.loading.toastType,
    toastTitle: state.loading.toastTitle,
    toastMessage: state.loading.toastMessage,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    oauth: (PhoneNumber) => dispatch(actions.auth.oauth(PhoneNumber)),
    authVerifyToken: (PhoneNumber, Code) =>
      dispatch(actions.auth.authVerifyToken(PhoneNumber, Code)),
    userLogin: (PhoneNumber, Password) => dispatch(actions.auth.userLogin(PhoneNumber, Password)),
    changeNumber: () => dispatch(actions.auth.changeNumber()),
    hideToast: () => dispatch(actions.actionBase.hideToast()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Auth);

const styles = StyleSheet.create({
  main: { backgroundColor: COLOR_PRIMARY_MOST_LIGHT, flex: 1 },
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
  textInput: {
    fontSize: 12,
    textAlign: 'center',
  },
  textInputLink: {
    fontSize: 12,
    color: 'blue',
    fontFamily: 'Bold',
    textAlign: 'center',
  },
});
