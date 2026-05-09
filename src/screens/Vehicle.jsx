import React, { PureComponent } from 'react';
import {
  Dimensions,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import * as actions from '../store/actions';
import { WebView } from 'react-native-webview';
import {
  COLOR_PRIMARY,
  COLOR_PRIMARY_DARK,
  COLOR_PRIMARY_LIGHT,
  COLOR_PRIMARY_MORE_LIGHT,
  COLOR_PRIMARY_WHITE,
} from '../constants/colors';
import Toolbar from '../components/Toolbar';
import TimeAgo from 'react-native-timeago';
import ReactNativeSpeedometerEsm from '../components/react-native-speedometer';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const { height, width } = Dimensions.get('window');

class Home extends PureComponent {
  state = { track: true, favorite: false, showMap: true, fullScreen: false };
  webRef = null;

  onBackPress = () => {
    this.props.navigation.goBack();
  };

  onFavoritePressHandler = () => {
    let favorite = !this.state.favorite;
    this.setState({ favorite });
  };

  componentDidMount() {
    this.props.getUserInfo();
  }

  onFollowSwitchHandler = () => {
    let track = !this.state.track;
    this.setState({ track });
  };
  onToggleFullscreenHandler = () => {
    let fullScreen = !this.state.fullScreen;
    this.setState({ fullScreen, showMap: false }, () => this.setState({ showMap: true }));
  };

  onGoToMapHandler = () => {
    let latitude = this.props.selectedVehicle?.GpsData?.Latitude;
    let longitude = this.props.selectedVehicle?.GpsData?.Longitude;
    let label = this.props.selectedVehicle?.Vehicle?.Name;

    const url = Platform.select({
      ios: 'maps:' + latitude + ',' + longitude + '?q=' + label,
      android: `google.navigation:q=${latitude}+${longitude}`,
    });
    Linking.openURL(url);
  };

  componentWillReceiveProps(nextProps, nextContext) {
    if (nextProps.selectedVehicle && nextProps.selectedVehicle.GpsData) {
      if (nextProps.selectedVehicle?.Vehicle?._id != this.props.selectedVehicle?.Vehicle?._id) {
        this.setState({ track: true, showMap: false, fullScreen: false }, () =>
          this.setState({ showMap: true })
        );
      }
      let data = {};
      data.subName = nextProps.selectedVehicle?.Vehicle?.PlateNumber;
      data.id = nextProps.selectedVehicle?.Vehicle?._id;
      data.imei = nextProps.selectedVehicle?.GpsData?.Imei;
      data.lastDateTime = nextProps.selectedVehicle?.GpsData?.DateTime;
      data.latitude = parseFloat(nextProps.selectedVehicle?.GpsData?.Latitude);
      data.longitude = parseFloat(nextProps.selectedVehicle?.GpsData?.Longitude);
      data.name = nextProps.selectedVehicle?.Vehicle?.Name;
      data.speed = nextProps.selectedVehicle?.GpsData?.Speed;
      // data.idRow = nextProps.selectedVehicle?.GpsData?.;
      data.Eye = true;
      data.Follow = this.state.track;
      this.webRef.postMessage(JSON.stringify([data]));
      this.webRef.postMessage(JSON.stringify({ Follow: data.imei }));
    }
  }

  render() {
    const { selectedVehicle } = this.props;
    const { track, favorite, showMap, fullScreen } = this.state;

    let secondsFromLastUpdate = (new Date() - new Date(selectedVehicle?.GpsData?.DateTime)) / 1000;

    let toolbarStyle = {
      start: {
        onPress: this.onBackPress,
        content: 'chevron-right',
      },
      end: {
        onPress: this.props.navigation.openDrawer,
        icon: 'grid_view',
        title: 'فیلترها',
      },
      end2: {
        onPress: this.onFavoritePressHandler,
        icon: favorite ? 'star' : 'star_outline',
        size: 35,
        title: 'فیلترها',
      },
      title: selectedVehicle?.Vehicle?.Name,
    };

    return (
      <View style={{ flex: 1, backgroundColor: COLOR_PRIMARY }}>
        <Toolbar customStyle={toolbarStyle} />
        {fullScreen ? (
          <View style={{ flex: 1, alignItems: 'center', marginVertical: 5 }}>
            {showMap && (
              <WebView
                originWhitelist={['*']}
                source={{
                  uri: 'http://45.149.77.57:3000/appMobile/IndexMobileNew.html',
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
                end: 25,
                bottom: 10,
                elevation: 2,
                backgroundColor: COLOR_PRIMARY_WHITE,
                padding: 12,
                borderRadius: 50,
              }}
              onPress={this.onGoToMapHandler}
            >
              <MaterialCommunityIcons
                style={{ color: COLOR_PRIMARY }}
                name='google-maps'
                color={'#797979'}
                size={30}
              />
            </TouchableOpacity>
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
            <TouchableOpacity
              onPress={this.onFollowSwitchHandler}
              style={{
                position: 'absolute',
                start: 25,
                bottom: 90,
                elevation: 2,
                backgroundColor: !track ? COLOR_PRIMARY_WHITE : COLOR_PRIMARY,
                padding: 12,
                borderRadius: 50,
              }}
            >
              <MaterialCommunityIcons
                style={{ color: track ? COLOR_PRIMARY_WHITE : COLOR_PRIMARY }}
                name='shoe-print'
                color={'#797979'}
                size={30}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={this.onToggleFullscreenHandler}
              style={{
                color: COLOR_PRIMARY,
                position: 'absolute',
                start: 25,
                top: 10,
                elevation: 2,
                backgroundColor: COLOR_PRIMARY_WHITE,
                padding: 12,
                borderRadius: 50,
              }}
            >
              <Feather
                style={{ color: COLOR_PRIMARY }}
                name='minimize'
                color={'#797979'}
                size={30}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{ flex: 1, flexDirection: 'column' }}>
            <View style={{ flex: 1.3, alignItems: 'center', marginVertical: 10 }}>
              {showMap && (
                <WebView
                  originWhitelist={['*']}
                  source={{
                    uri: 'http://45.149.77.57:3000/appMobile/IndexMobileNew.html',
                  }}
                  style={{
                    height: height / 2 - 40,
                    width: width - 30,
                  }}
                  onMessage={(event) => {
                    this.callLoadDataModal(event.nativeEvent);
                    // //console.log(event.nativeEvent)
                    // Alert.alert('es',event.nativeEvent.data)
                  }}
                  injectedJavaScript={`
            $('#map').css('height',${2 * ((height / 5) * 3)});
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
                  end: 25,
                  bottom: 10,
                  elevation: 2,
                  backgroundColor: COLOR_PRIMARY_WHITE,
                  padding: 12,
                  borderRadius: 50,
                }}
                onPress={this.onGoToMapHandler}
              >
                <MaterialCommunityIcons
                  style={{ color: COLOR_PRIMARY }}
                  name='google-maps'
                  color={'#797979'}
                  size={30}
                />
              </TouchableOpacity>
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
              <TouchableOpacity
                onPress={this.onFollowSwitchHandler}
                style={{
                  position: 'absolute',
                  start: 25,
                  bottom: 90,
                  elevation: 2,
                  backgroundColor: !track ? COLOR_PRIMARY_WHITE : COLOR_PRIMARY,
                  padding: 12,
                  borderRadius: 50,
                }}
              >
                <MaterialCommunityIcons
                  style={{ color: track ? COLOR_PRIMARY_WHITE : COLOR_PRIMARY }}
                  name='shoe-print'
                  color={'#797979'}
                  size={30}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={this.onToggleFullscreenHandler}
                style={{
                  color: COLOR_PRIMARY,
                  position: 'absolute',
                  start: 25,
                  top: 10,
                  elevation: 2,
                  backgroundColor: COLOR_PRIMARY_WHITE,
                  padding: 12,
                  borderRadius: 50,
                }}
              >
                <MaterialCommunityIcons
                  style={{ color: COLOR_PRIMARY }}
                  name='arrow-expand-all'
                  color={'#797979'}
                  size={30}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.container}>
              <ScrollView>
                {secondsFromLastUpdate > 300 && secondsFromLastUpdate < 3600 && (
                  <Text
                    style={{
                      position: 'absolute',
                      end: 50,
                      top: 5,
                      fontFamily: 'Bold',
                      fontSize: 12,
                      color: 'orange',
                    }}
                  >
                    دارای تاخیر
                  </Text>
                )}
                {secondsFromLastUpdate > 3600 && (
                  <Text
                    style={{
                      position: 'absolute',
                      end: 50,
                      top: 5,
                      fontFamily: 'Bold',
                      fontSize: 12,
                      color: 'red',
                    }}
                  >
                    غیرفعال
                  </Text>
                )}
                <Text
                  style={{
                    width: '100%',
                    fontFamily: 'Bold',
                    fontSize: 14,
                    color: COLOR_PRIMARY_DARK,
                    borderBottomWidth: 1,
                    borderColor: COLOR_PRIMARY_LIGHT,
                  }}
                >
                  اطلاعات دستگاه
                </Text>
                <View style={{ flexDirection: 'row' }}>
                  <View
                    style={{
                      flex: 1,
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingTop: 5,
                    }}
                  >
                    <FontAwesome5
                      style={{ color: COLOR_PRIMARY }}
                      name='car'
                      color={COLOR_PRIMARY}
                      size={40}
                    />
                    <Text style={{ fontFamily: 'Bold', fontSize: 14, color: COLOR_PRIMARY }}>
                      سواری
                    </Text>
                  </View>
                  <View style={{ flex: 2, flexDirection: 'column' }}>
                    <View style={{ flexDirection: 'row' }}>
                      <Text style={{ flex: 1, fontSize: 12 }}>شماره پلاک:</Text>
                      <Text style={{ flex: 1.5, fontSize: 12 }}>
                        {selectedVehicle?.Vehicle?.PlateNumber
                          ? selectedVehicle?.Vehicle?.PlateNumber
                          : '---'}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      <Text style={{ flex: 1, fontSize: 12 }}>شناسه یکتا:</Text>
                      <Text style={{ flex: 1.5, fontSize: 12 }}>
                        {selectedVehicle?.GpsData?.Imei ? selectedVehicle?.GpsData?.Imei : '---'}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      <Text style={{ flex: 1, fontSize: 12 }}>شماره سریال:</Text>
                      <Text style={{ flex: 1.5, fontSize: 12 }}>
                        {selectedVehicle?.GpsData?.SerialNumber
                          ? selectedVehicle?.GpsData?.SerialNumber
                          : '---'}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      <Text style={{ flex: 1, fontSize: 12 }}>آخرین آپدیت:</Text>
                      {selectedVehicle?.GpsData?.DateTime ? (
                        <TimeAgo
                          style={{ flex: 1.5, fontSize: 12 }}
                          time={selectedVehicle?.GpsData?.DateTime}
                        />
                      ) : (
                        <Text style={{ flex: 1, fontSize: 12 }}>ندارد</Text>
                      )}
                    </View>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 20,
                    justifyContent: 'space-between',
                    width: '95%',
                  }}
                >
                  <View style={{ marginBottom: -50 }}>
                    <ReactNativeSpeedometerEsm value={selectedVehicle?.GpsData?.Speed} size={150} />
                  </View>
                  <View style={{ marginBottom: -50 }}>
                    <AnimatedCircularProgress
                      size={150}
                      width={20}
                      backgroundWidth={30}
                      fill={parseInt(selectedVehicle?.GpsData?.BatteryVoltage)}
                      tintColor='red'
                      tintColorSecondary='green'
                      backgroundColor={COLOR_PRIMARY_MORE_LIGHT}
                      arcSweepAngle={180}
                      rotation={270}
                      lineCap='butt'
                    >
                      {(fill) => (
                        <View style={{ alignItems: 'center' }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}
                          >
                            <Text
                              style={{
                                color: 'black',
                                fontSize: 16,
                                fontFamily: 'Bold',
                              }}
                            >
                              {selectedVehicle?.GpsData?.BatteryVoltage}%
                            </Text>
                            <Icon name={'battery'} color={'black'} size={30} />
                          </View>
                        </View>
                      )}
                    </AnimatedCircularProgress>
                  </View>
                </View>
              </ScrollView>
            </View>
          </View>
        )}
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
