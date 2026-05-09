import React, { PureComponent } from 'react';
import { Dimensions, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { COLOR_PRIMARY, COLOR_PRIMARY_WHITE } from '../constants/colors';
import Toolbar from '../components/Toolbar';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  SMS_MESSAGE_IO_OFF,
  SMS_MESSAGE_IO_ON,
  SMS_MESSAGE_RELAY_OFF,
  SMS_MESSAGE_RELAY_ON,
} from '../constants/constants';

const { height, width } = Dimensions.get('window');

class Home extends PureComponent {
  state = {};
  onBackPress = () => {
    this.props.navigation.goBack();
  };

  componentWillReceiveProps(nextProps, nextContext) {
    if (nextProps.selectedVehicle && nextProps.selectedVehicle.GpsData) {
      // data.subName = nextProps.selectedVehicle?.Vehicle?.PlateNumber;
    }
  }

  render() {
    const { selectedVehicle } = this.props;

    let toolbarStyle = {
      start: {
        onPress: this.onBackPress,
        content: 'chevron-right',
      },
      title: 'حسگرهای ' + selectedVehicle?.Vehicle?.Name,
    };

    return (
      <View style={{ flex: 1, backgroundColor: COLOR_PRIMARY }}>
        <Toolbar customStyle={toolbarStyle} />

        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ flexDirection: 'row', marginBottom: 10 }}>
            <TouchableOpacity
              style={{
                width: 120,
                height: 120,
                borderRadius: 20,
                backgroundColor: COLOR_PRIMARY_WHITE,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 10,
                elevation: 2,
                paddingStart: 20,
                paddingTop: 20,
                marginEnd: 10,
              }}
              onPress={() =>
                Linking.openURL(
                  `sms:${selectedVehicle.Vehicle.SimCard}?body=${SMS_MESSAGE_RELAY_OFF}`
                )
              }
            >
              <MaterialIcons name='power-off' size={50} color={COLOR_PRIMARY} />
              <Text style={{ color: COLOR_PRIMARY, fontSize: 18, fontFamily: 'Bold' }}>
                رله خاموش
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: 120,
                height: 120,
                borderRadius: 20,
                backgroundColor: COLOR_PRIMARY_WHITE,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 10,
                elevation: 2,
                paddingStart: 20,
                paddingTop: 20,
              }}
              onPress={() =>
                Linking.openURL(
                  `sms:${selectedVehicle.Vehicle.SimCard}?body=${SMS_MESSAGE_RELAY_ON}`
                )
              }
            >
              <MaterialIcons name='power' size={50} color={COLOR_PRIMARY} />
              <Text style={{ color: COLOR_PRIMARY, fontSize: 18, fontFamily: 'Bold' }}>
                رله روشن
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', marginBottom: 10 }}>
            <TouchableOpacity
              style={{
                width: 120,
                height: 120,
                borderRadius: 20,
                backgroundColor: COLOR_PRIMARY_WHITE,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 10,
                elevation: 2,
                paddingStart: 20,
                paddingTop: 20,
                marginEnd: 10,
              }}
              onPress={() =>
                Linking.openURL(`sms:${selectedVehicle.Vehicle.SimCard}?body=${SMS_MESSAGE_IO_OFF}`)
              }
            >
              <MaterialCommunityIcons name='audio-video-off' size={50} color={COLOR_PRIMARY} />
              <Text
                style={{
                  color: COLOR_PRIMARY,
                  fontSize: 18,
                  fontFamily: 'Bold',
                  textAlign: 'left',
                }}
              >
                {'‎خاموش IO'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: 120,
                height: 120,
                borderRadius: 20,
                backgroundColor: COLOR_PRIMARY_WHITE,
                alignItems: 'center',
                justifyContent: 'center',
                padding: 10,
                elevation: 2,
                paddingStart: 20,
                paddingTop: 20,
              }}
              onPress={() =>
                Linking.openURL(`sms:${selectedVehicle.Vehicle.SimCard}?body=${SMS_MESSAGE_IO_ON}`)
              }
            >
              <MaterialCommunityIcons name='audio-video' size={50} color={COLOR_PRIMARY} />
              <Text style={{ color: COLOR_PRIMARY, fontSize: 18, fontFamily: 'Bold' }}>
                {'‎روشن IO'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedVehicle: state.user.selectedVehicle,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);

const styles = StyleSheet.create({});
