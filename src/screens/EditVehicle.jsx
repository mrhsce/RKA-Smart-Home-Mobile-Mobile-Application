import React, { PureComponent } from 'react';
import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import * as actions from '../store/actions';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ListDialogPopUp from '../components/ListDialogPopUp';
import {
  COLOR_PRIMARY,
  COLOR_PRIMARY_DARK,
  COLOR_PRIMARY_MORE_LIGHT,
  COLOR_PRIMARY_WHITE,
} from '../constants/colors';
import Toolbar from '../components/Toolbar';
import LoadingView from '../components/Loading';

const { height, width } = Dimensions.get('window');

const CAR_TYPES = [{ id: '61e80f43d6382f47360d4e53', title: 'سواری' }];

class Home extends PureComponent {
  state = {
    serialNumber: '',
    mobile: null,
    name: null,
    plateNumber: null,
    selectedCarType: null,
    pristine: true,
  };

  componentWillReceiveProps(nextProps, nextContext) {
    this.setState({
      serialNumber: nextProps.selectedVehicle?.GpsData?.Imei,
      mobile: nextProps.selectedVehicle?.Vehicle?.SimCard,
      name: nextProps.selectedVehicle?.Vehicle?.Name,
      plateNumber: nextProps.selectedVehicle?.Vehicle?.PlateNumber,
      selectedCarType: nextProps.selectedVehicle?.Vehicle?.Type._id ? CAR_TYPES[0] : null,
    });
    if (nextProps.selectedVehicle?.Vehicle?._id != this.props.selectedVehicle?.Vehicle?._id) {
      this.setState({ pristine: true });
    }
  }

  onBackPressHandler = () => {
    this.setState({
      serialNumber: null,
      mobile: null,
      name: null,
      plateNumber: null,
      selectedCarType: null,
      pristine: true,
    });
    this.props.navigation.goBack();
  };

  submit = () => {
    const { serialNumber, mobile, name, plateNumber, selectedCarType } = this.state;
    const { selectedVehicle, loading } = this.props;

    let data = {
      Name: name,
      PlateNumber: plateNumber,
      SimCard: mobile,
      Type: selectedCarType?.id,
    };

    if (selectedVehicle) {
      data.Id = selectedVehicle.Vehicle._id;
    } else {
      data.UniqueId = serialNumber;
    }

    this.props.addOrUpdateVehicle(data, this.onBackPressHandler);
  };

  render() {
    const { selectedVehicle, loading } = this.props;
    const { serialNumber, mobile, name, plateNumber, selectedCarType, pristine } = this.state;
    let toolbarStyle = {
      start: {
        onPress: this.onBackPressHandler,
        content: 'chevron-right',
      },
      title: selectedVehicle ? 'ویرایش ' + selectedVehicle?.Vehicle?.Name : 'افزودن دستگاه',
    };
    return (
      <View style={[styles.subContainer]}>
        <Toolbar customStyle={toolbarStyle} />
        {loading ? (
          <LoadingView message='در حال ارسال اطلاعات به سرور ، لطفا صبور باشید...' />
        ) : (
          <>
            <KeyboardAwareScrollView
              style={{
                paddingBottom: 30,
                paddingHorizontal: 15,
                flex: 1,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.inputTitle}>شماره سریال</Text>
                <Text style={styles.counterTitle}>
                  {serialNumber ? serialNumber.length : 0} / 7
                </Text>
              </View>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    fontSize: 16,
                    textAlign: 'center',
                    backgroundColor: selectedVehicle
                      ? COLOR_PRIMARY_MORE_LIGHT
                      : COLOR_PRIMARY_WHITE,
                  },
                ]}
                maxLength={7}
                editable={!selectedVehicle}
                keyboardType={'numeric'}
                value={serialNumber}
                placeholder='شماره سریال دستگاه را وارد کنید'
                onChangeText={(text) => {
                  if (text != '') {
                    this.setState({ serialNumber: text, pristine: false });
                  } else {
                    this.setState({ serialNumber: null, pristine: false });
                  }
                }}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.inputTitle}>شماره سیمکارت</Text>
                <Text style={styles.counterTitle}>{mobile ? mobile.length : 0} / 11</Text>
              </View>
              <TextInput
                style={styles.textInput}
                maxLength={11}
                keyboardType={'phone-pad'}
                value={mobile}
                placeholder='شماره سیم کارت دستگاه را وارد کنید'
                onChangeText={(text) => {
                  if (text != '') {
                    this.setState({ mobile: text, pristine: false });
                  } else {
                    this.setState({ mobile: null, pristine: false });
                  }
                }}
              />

              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.inputTitle}>نام خودرو</Text>
                <Text style={styles.counterTitle}>{name ? name.length : 0} / 40</Text>
              </View>
              <TextInput
                style={styles.textInput}
                maxLength={40}
                value={name}
                placeholder='نام خودرو را وارد نمایید'
                onChangeText={(text) => {
                  if (text != '') {
                    this.setState({ name: text, pristine: false });
                  } else {
                    this.setState({ name: null, pristine: false });
                  }
                }}
              />

              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.inputTitle}>شماره پلاک</Text>
                <Text style={styles.counterTitle}>{plateNumber ? plateNumber.length : 0} / 30</Text>
              </View>
              <TextInput
                style={styles.textInput}
                maxLength={30}
                value={plateNumber}
                placeholder='شماره پلاک خودرو را وارد کنید'
                onChangeText={(text) => {
                  if (text != '') {
                    this.setState({ plateNumber: text, pristine: false });
                  } else {
                    this.setState({ plateNumber: null, pristine: false });
                  }
                }}
              />
              <Text style={{ color: '#878787', fontSize: 16, marginTop: 20, marginBottom: 5 }}>
                نوع خودرو
              </Text>
              <ListDialogPopUp
                colorPicker
                title={'نوع خودرو'}
                snake
                items={CAR_TYPES}
                placeholder={'انتخاب کنید'}
                selectedItem={selectedCarType}
                onValueChange={(item) => {
                  this.setState({ selectedCarType: item, pristine: false });
                }}
                itemComponent={(item) => (
                  <View
                    style={{
                      flexDirection: 'row',
                      paddingHorizontal: 8,
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        marginVertical: 10,
                        paddingVertical: 6,
                        backgroundColor: item.title,
                        textAlign: 'center',
                        flex: 1,
                      }}
                    >
                      {item.title}
                    </Text>
                  </View>
                )}
              />
            </KeyboardAwareScrollView>

            <View style={{ height: 60 }}>
              <TouchableOpacity
                style={{ marginTop: 0, flex: 1, flexDirection: 'row' }}
                onPress={this.submit}
                disabled={!(!pristine && name && mobile && serialNumber && selectedCarType)}
              >
                <View
                  style={{
                    flex: 1,
                    height: 60,
                    backgroundColor:
                      !pristine && name && mobile && serialNumber && selectedCarType
                        ? COLOR_PRIMARY
                        : '#D5CBCB',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: 18, color: 'white' }}>
                    {selectedVehicle ? 'به‌روزرسانی دستگاه' : 'ثبت دستگاه'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedVehicle: state.user.selectedVehicle,
    loading: state.user.loading,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    addOrUpdateVehicle: (data, successCallback, failureCallback) =>
      dispatch(actions.userVehicle.addOrUpdateVehicle(data, successCallback, failureCallback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);

const styles = StyleSheet.create({
  textInput: {
    backgroundColor: COLOR_PRIMARY_WHITE,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 12,
    paddingTop: 5,
    paddingBottom: 7,
    borderWidth: 1,
    borderRadius: 20,
    borderColor: COLOR_PRIMARY_MORE_LIGHT,
  },
  inputTitle: {
    marginStart: 7,
    color: COLOR_PRIMARY_DARK,
    fontSize: 16,
    marginTop: 20,
  },
  counterTitle: {
    color: '#5D4A4A',
    fontSize: 10,
    alignSelf: 'flex-end',
    marginBottom: 5,
    marginEnd: 10,
  },
  subContainer: {
    flex: 1,
  },
});
