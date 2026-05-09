import React from 'react';
import { SOCKET_URL } from './src/constants/constants';
import openSocket from 'socket.io-client';
import { Provider, connect } from 'react-redux';
import { useFonts } from '@use-expo/font';
import { PersistGate } from 'redux-persist/integration/react';
import LoadingView from './src/components/Loading';
import DrawerContent from './src/components/DrawerContent';
import { COLOR_PRIMARY_DARK } from './src/constants/colors';
import { setCustomText, setCustomTextInput } from 'react-native-global-props';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import * as actions from './src/store/actions';
import store from './src/store';
import { Text, TextInput } from 'react-native';
import ToastCard from './src/components/ToastCard';
// TEMP For gesture handler warning
import { LogBox } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
// import firebase from 'react-native-firebase';
import Auth from './src/screens/Auth';
import { setAuthHeader } from './src/store/services/axios';
import MainTabScreen from './src/screens/MainTabScreen';
import { setShowToast } from './src/utils';
import Vehicle from './src/screens/Vehicle';
import EditVehicle from './src/screens/EditVehicle';
import { VehicleDrawerContent } from './src/components/vehicle';
import Caller from './src/screens/Caller';
import Sensors from './src/screens/Sensors';
import History from './src/screens/History';
import { AssertionModal } from './src/components';
import Rules from './src/screens/Rules';
import About from './src/screens/About';
LogBox.ignoreLogs([
  "[react-native-gesture-handler] Seems like you're using an old API with gesture components, check out new Gestures system!",
]);

const MainDrawer = createDrawerNavigator();
const VehicleDrawer = createDrawerNavigator();
const Stack = createStackNavigator();
const customTextProps = {
  style: {
    fontFamily: 'Regular',
    writingDirection: 'rtl',
    color: COLOR_PRIMARY_DARK,
    textAlign: 'left',
  },
};
setCustomText(customTextProps);
setCustomTextInput(customTextProps);

// Override Text scaling
if (Text.defaultProps) {
  Text.defaultProps.allowFontScaling = false;
} else {
  Text.defaultProps = {};
  Text.defaultProps.allowFontScaling = false;
}

// Override Text scaling in input fields
if (TextInput.defaultProps) {
  TextInput.defaultProps.allowFontScaling = false;
} else {
  TextInput.defaultProps = {};
  TextInput.defaultProps.allowFontScaling = false;
}

const VehicleScreen = ({}) => (
  <VehicleDrawer.Navigator
    screenOptions={{
      headerShown: false,
      // drawerPosition: "left"
    }}
    drawerContent={(props) => <VehicleDrawerContent {...props} />}
  >
    <VehicleDrawer.Screen name='Vehicle' component={Vehicle} />
    <VehicleDrawer.Screen name='Caller' component={Caller} />
    <VehicleDrawer.Screen name='Sensors' component={Sensors} />
    <MainDrawer.Screen name='History' component={History} />
  </VehicleDrawer.Navigator>
);

class App extends React.Component {
  constructor(props) {
    super(props);
    if (props.token) {
      setAuthHeader(props.token);
      props.startSocket(props.token);
    }
  }
  componentDidMount() {
    setShowToast(this.props.showToast);

    // this.onTokenRefreshListener = firebase.messaging().onTokenRefresh(async (fcmToken) => {
    //   const token = await AsyncStorage.getItem(FCM_TOKEN);
    //   if (token) {
    //     await AsyncStorage.removeItem(FCM_TOKEN);
    //     storeFcmToken(fcmToken, this.props.showToast);
    //   }
    // });
    // this.checkPushPermission();
  }

  componentWillUnmount = () => {
    this.props.stopSocket();
  };

  render() {
    const { token, onBoarding } = this.props;
    const props = this.props;
    return (
      <>
        {token ? (
          <NavigationContainer>
            <Stack.Navigator screenOptions={{ header: () => null }}>
              <Stack.Screen name='Auth' component={Auth} />
            </Stack.Navigator>
          </NavigationContainer>
        ) : (
          <NavigationContainer>
            {onBoarding ? (
              <Stack.Navigator screenOptions={{ header: () => null }}>
                {/*<Stack.Screen name='OnBoarding' component={OnBoarding} />*/}
              </Stack.Navigator>
            ) : (
              <MainDrawer.Navigator
                screenOptions={{
                  headerShown: false,
                }}
                drawerContent={(props) => <DrawerContent {...props} />}
              >
                <MainDrawer.Screen name='Main' component={MainTabScreen} />
                <MainDrawer.Screen name='Vehicle' component={VehicleScreen} />
                <MainDrawer.Screen name='Rules' component={Rules} />
                <MainDrawer.Screen name='About' component={About} />
                <MainDrawer.Screen
                  options={{ headerTitle: (props) => <Text>Hello world</Text> }}
                  name='EditVehicle'
                  component={EditVehicle}
                />
              </MainDrawer.Navigator>
            )}
          </NavigationContainer>
        )}
        <AssertionModal
          showSnake={props.showAssertion}
          message={props.message}
          title={props.title}
          acceptTitle={props.acceptTitle}
          rejectTitle={props.rejectTitle}
          onAccept={() => {
            props.acceptCallBack();
            props.hideAssertionOverlay();
          }}
          onReject={() => {
            props.rejectCallBack();
            props.hideAssertionOverlay();
          }}
        />

        <ToastCard
          visible={this.props.toastVisible}
          type={this.props.toastType}
          title={this.props.toastTitle}
          message={this.props.toastMessage}
          onClose={this.props.hideToast}
        />
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    token: state.auth.token,
    // onBoarding: state.auth.onBoarding,
    onBoarding: false,

    toastVisible: state.loading.toastVisible,
    toastType: state.loading.toastType,
    toastTitle: state.loading.toastTitle,
    toastMessage: state.loading.toastMessage,
    showSetup: state.loading.showSetup,

    showAssertion: state.loading.showAssertion,
    acceptTitle: state.loading.acceptTitle,
    rejectTitle: state.loading.rejectTitle,
    message: state.loading.message,
    title: state.loading.title,
    acceptCallBack: state.loading.acceptCallBack,
    rejectCallBack: state.loading.rejectCallBack,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    hideAssertionOverlay: () => dispatch(actions.actionBase.hideAssertionOverlay()),
    hideToast: () => dispatch(actions.actionBase.hideToast()),
    showToast: (type, title, message) =>
      dispatch(actions.actionBase.showToast(type, title, message)),
    startSocket: (token) => dispatch(actions.socket.startSocket(token)),
    stopSocket: () => dispatch(actions.socket.stopSocket()),
  };
};

export const Base = connect(mapStateToProps, mapDispatchToProps)(App);

export default (props) => {
  let [fontsLoaded] = useFonts({
    Black: require('./assets/fonts/IRANYekanBlack.ttf'),
    Bold: require('./assets/fonts/IRANYekanBold(FaNum).ttf'),
    ExtraBlack: require('./assets/fonts/IRANYekanExtraBlack.ttf'),
    ExtraBold: require('./assets/fonts/IRANYekanExtraBold.ttf'),
    Light: require('./assets/fonts/IRANYekanLight(FaNum).ttf'),
    Medium: require('./assets/fonts/IRANYekanMedium.ttf'),
    MobileRegular: require('./assets/fonts/IRANYekanMobileRegular.ttf'),
    Regular: require('./assets/fonts/IRANYekanRegular(FaNum).ttf'),
    Thin: require('./assets/fonts/IRANYekanThin.ttf'),
    Plano: require('./assets/fonts/rka.ttf'),
  });

  if (!fontsLoaded) {
    return <Text> </Text>;
  } else {
    return (
      <Provider store={store.store}>
        <PersistGate
          loading={<LoadingView message='در حال بارگزاری از دیتابیس ، لطفا صبور باشید...' />}
          persistor={store.persistor}
        >
          <Base />
        </PersistGate>
      </Provider>
    );
  }
};
