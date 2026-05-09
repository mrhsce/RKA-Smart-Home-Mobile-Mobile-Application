import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Switch } from 'react-native';
import { connect } from 'react-redux';
import TimeAgo from 'react-native-timeago';
import {
  COLOR_PRIMARY,
  COLOR_PRIMARY_MORE_LIGHT,
  COLOR_PRIMARY_MOST_LIGHT,
  COLOR_PRIMARY_WHITE,
} from '../../constants/colors';
import moment from 'moment';
import ReactNativeSpeedometerEsm from '../react-native-speedometer';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
require('moment/locale/fa');
moment.locale('fa');

const Component = ({ vehicle, onClick }) => {
  let secondsFromLastUpdate = (new Date() - new Date(vehicle.GpsData?.DateTime)) / 1000;
  return (
    <TouchableOpacity
      onPress={onClick}
      style={[
        styles.container,
        {
          backgroundColor:
            secondsFromLastUpdate < 300 ? COLOR_PRIMARY_WHITE : COLOR_PRIMARY_MOST_LIGHT,
        },
      ]}
    >
      <View
        style={{
          flexDirection: 'column',
          flex: 2.5,
          borderEndWidth: 2,
          borderColor: COLOR_PRIMARY_MORE_LIGHT,
        }}
      >
          <FontAwesome
              style={{ color: COLOR_PRIMARY, position: 'absolute', end: 7, top: 8 }}
              name='wifi'
              color={'#797979'}
              size={15}
          />
        <Text
          style={{
            alignSelf: 'flex-start',
            fontFamily: 'Bold',
            fontSize: 16,
            marginBottom: 10,
            marginTop: 5,
          }}
        >
          نام ابزار
        </Text>
      </View>
        <View
          style={{
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 0.7,
            marginTop: 10,
          }}
        >
            <Switch
                style={{ transform: [{ scaleX: 1.4 }, { scaleY: 1.4 }] , marginBottom: 10}}
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                // thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                // onValueChange={toggleSwitch}
                // value={isEnabled}
            />
            <Switch
                style={{ transform: [{ scaleX: 1.4 }, { scaleY: 1.4 }] , marginBottom: 10}}
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                // thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                // onValueChange={toggleSwitch}
                // value={isEnabled}
            />
            <Switch
                style={{ transform: [{ scaleX: 1.4 }, { scaleY: 1.4 }] , marginBottom: 10}}
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                // thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                // onValueChange={toggleSwitch}
                // value={isEnabled}
            />
            <Switch
                style={{ transform: [{ scaleX: 1.4 }, { scaleY: 1.4 }] , marginBottom: 10}}
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                // thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
                ios_backgroundColor="#3e3e3e"
                // onValueChange={toggleSwitch}
                // value={isEnabled}
            />
        </View>
    </TouchableOpacity>
  );
};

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
    flexDirection: 'row',
    paddingStart: 15,
    paddingVertical: 5,
    marginBottom: 15,
    marginHorizontal: 20,
    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',
  },
    buttonContainer: {
      flexDirection: "column",
    }
});
