import React, { PureComponent } from 'react';
import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import * as actions from '../store/actions';
import { WebView } from 'react-native-webview';
import { COLOR_PRIMARY, COLOR_PRIMARY_WHITE } from '../constants/colors';
import Toolbar from '../components/Toolbar';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { height, width } = Dimensions.get('window');

class Home extends PureComponent {
  state = { showMap: true, status: true };
  webRef = null;

  onBackPress = () => {
    this.props.navigation.goBack();
  };

  componentWillReceiveProps(nextProps, nextContext) {
    if (nextProps.selectedVehicle && nextProps.selectedVehicle.GpsData) {
      if (nextProps.selectedVehicle?.Vehicle?._id != this.props.selectedVehicle?.Vehicle?._id) {
        this.setState({ showMap: false }, () => this.setState({ showMap: true }));
      }
      if (this.state.status) {
        let data = {
          Token: nextProps.token,
          Id: nextProps.selectedVehicle?.Vehicle?._id,
          // DateTime: {
          //   Status: 'ON',
          //   Start: '2022-1-01 00:00:00:00+00:00',
          //   End: '2022-3-11 23:59:59:00+00:00',
          // },
          Paging: {
            Status: 'OFF',
            Page: 0,
          },
          Filter: {
            Status: 'ON',
            Value: 'Today',
          },
          IgnoredStops: '>1',
        };
        this.webRef.postMessage(JSON.stringify(data));
        this.setState({ status: false });
      }
    }
  }

  render() {
    const { selectedVehicle } = this.props;
    const { showMap } = this.state;

    let toolbarStyle = {
      start: {
        onPress: this.onBackPress,
        content: 'chevron-right',
      },
      title: 'گزارش‌های ' + selectedVehicle?.Vehicle?.Name,
    };

    return (
      <View style={{ flex: 1, backgroundColor: COLOR_PRIMARY }}>
        <Toolbar customStyle={toolbarStyle} />
        <View style={{ flex: 1, alignItems: 'center', marginVertical: 5 }}>
          {showMap && (
            <WebView
              originWhitelist={['*']}
              source={{
                uri: 'http://45.149.77.57:3005/appMobile/history.html',
              }}
              style={{
                height: height - 40,
                width: width - 10,
              }}
              onMessage={(event) => {
                this.callLoadDataModal(event.nativeEvent);
                // //console.log(event.nativeEvent)
                // Alert.alert('es',event.nativeEvent.data)
              }}
              injectedJavaScript={`
            $('#map').css('height',${2.2 * height});
            map.updateSize();
            map.calculateBounds();
            true; // note: this is required, or you'll sometimes get silent failures
  `}
              ref={(ref) => (this.webRef = ref)}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
              cacheEnabled={true}
            />
          )}

          <TouchableOpacity
            style={{
              color: COLOR_PRIMARY,
              position: 'absolute',
              start: 25,
              bottom: 10,
              elevation: 2,
              backgroundColor: COLOR_PRIMARY_WHITE,
              padding: 12,
              borderRadius: 50,
            }}
          >
            <MaterialCommunityIcons
              style={{ color: COLOR_PRIMARY }}
              name='crosshairs-gps'
              color={'#797979'}
              size={30}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedVehicle: state.user.selectedVehicle,
    token: state.auth.token,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getUserInfo: () => dispatch(actions.user.getUserInfo()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 5,
    backgroundColor: COLOR_PRIMARY_WHITE,
    marginBottom: 10,
    marginHorizontal: 15,
    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center',
  },
  view: {
    backgroundColor: '#F5F5F5',
    flex: 1,
  },
  text: {
    marginTop: 32,
    fontFamily: 'Bold',
    fontSize: 18,
    textAlign: 'center',
  },
  text2: {
    color: '#8a7e7e',
    marginHorizontal: 24,
    textAlign: 'center',
  },
});
