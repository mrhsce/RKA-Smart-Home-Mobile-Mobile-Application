import React, { PureComponent } from 'react';
import {
  Dimensions,
  FlatList,
  LayoutAnimation,
  RefreshControl,
  StyleSheet,
  Text,
  Animated,
  View,
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { connect } from 'react-redux';
import * as actions from '../store/actions';
import { DeviceListItem } from '../components/home';
import SearchHeader from '../components/home/SearchHeader';
import {
  COLOR_PRIMARY,
  COLOR_PRIMARY_DARK,
  COLOR_PRIMARY_MOST_LIGHT,
  COLOR_PRIMARY_WHITE,
} from '../constants/colors';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import Fab from '../components/Fab';
import { onScrollFab } from '../utils';
import Icon from 'react-native-vector-icons/AntDesign';
import ExitModal from '../components/ExitModal';
const { height, width } = Dimensions.get('window');

class Home extends PureComponent {
  vehicleViewRefList = [];
  setElement = (ref, index) => {
    this.vehicleViewRefList[index] = ref;
  };

  closeAllOtherSwipeables = (index) => {
    this.vehicleViewRefList.map((o, i) => {
      if (i != index) this.vehicleViewRefList[i].close();
    });
  };

  renderLeftActions = (progress, dragX, vehicle, index) => {
    const trans = dragX.interpolate({
      inputRange: [0, 50, 100, 101],
      outputRange: [-20, 0, 0, 1],
    });
    return (
      <View style={{ marginEnd: 15 }}>
        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={() => {
            this.addVehicleHandler(vehicle);
            this.vehicleViewRefList[index].close();
          }}
        >
          <Animated.View
            style={[
              styles.leftSwipeItem,
              {
                transform: [{ translateX: trans }],
              },
            ]}
          >
            <Icon name='setting' size={20} color={COLOR_PRIMARY_WHITE} />
            <Text style={{ fontFamily: 'Bold', color: COLOR_PRIMARY_WHITE }}>تنظیمات</Text>
          </Animated.View>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ flex: 1 }}
          onPress={() =>
            this.props.showAssertionOverlay(
              () => {
                this.props.deleteVehicle(vehicle.Vehicle.Imei);
                this.vehicleViewRefList[index].close();
              },
              `آیا از حذف ${vehicle.Vehicle.Name} اطمینان دارید؟`,
              'حذف دستگاه',
              'حذف کن',
              'منصرف شدم',
              () => this.vehicleViewRefList[index].close()
            )
          }
        >
          <Animated.View
            style={[
              styles.leftSwipeItem,
              {
                transform: [{ translateX: trans }],
                backgroundColor: '#e67e22',
              },
            ]}
          >
            <Icon name='reload1' size={20} color={COLOR_PRIMARY_WHITE} />
            <Text style={{ fontFamily: 'Bold', color: COLOR_PRIMARY_WHITE }}>ریست</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    );
  };

  state = { isFabVisible: true };
;
  componentDidMount() {
    this.props.getUserInfo();
  }

  onRefresh = () => {
    this.props.getUserInfo();
  };

  onVehicleClick = (vehicle) => {
    this.props.navigation.navigate('Vehicle');
    this.props.selectVehicle(vehicle);
  };

  addVehicleHandler = (vehicle = null) => {
    this.props.navigation.navigate('EditVehicle');
    this.props.selectVehicle(vehicle);
  };

  onScrollFab = (event) => {
    const fabStatus = onScrollFab(event, this._listViewOffset);
    this._listViewOffset = fabStatus.currentOffset;
    if (fabStatus.isFabVisible !== this.state.isFabVisible) {
      LayoutAnimation.configureNext(fabStatus.customLayoutLinear);
      this.setState({ isFabVisible: fabStatus.isFabVisible });
    }
  };

  render() {
    const { loading, vehicles, navigation } = this.props;
    const props = this.props;
    const { searchTerm, isFabVisible } = this.state;

    return (
      <>
        <StatusBar
            backgroundColor={COLOR_PRIMARY}
            barStyle="light-content"
        />
        <SearchHeader
          loading={loading}
          showSearchView={false}
          searchTerm={searchTerm}
          onMenuPress={navigation.openDrawer}
          onFavoritePress={() => {}}
          onNotificationPress={() => navigation.navigate('Pro')}
          onChangeSearchTerm={this.onChangeSearchTerm}
          onLocationSelect={this.onLocationSelect}
          onLocationChangeSearchTerm={this.onLocationChangeSearchTerm}
          onLocationExit={this.onLocationExit}
        />
        <FlatList
          keyboardShouldPersistTaps={'handled'}
          onScroll={this.onScrollFab}
          style={{
            backgroundColor: vehicles?.length > 0 ? COLOR_PRIMARY : COLOR_PRIMARY_MOST_LIGHT,
          }}
          keyExtractor={(item, index) => index}
          data={vehicles}
          renderItem={({ item, index }) => (
            <Swipeable
              onSwipeableWillOpen={() => this.closeAllOtherSwipeables(index)}
              friction={1.5}
              ref={(ref) => this.setElement(ref, index)}
              useNativeAnimations={true}
              renderLeftActions={(progress, dragX) =>
                this.renderLeftActions(progress, dragX, item, index)
              }
            >
              <DeviceListItem key={index} vehicle={item} onClick={() => {}} />
            </Swipeable>
          )}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={this.onRefresh} />}
          ListEmptyComponent={
            <View style={{ backgroundColor: COLOR_PRIMARY }}>
              <View style={styles.container}>

                <View style={{width: width, backgroundColor: COLOR_PRIMARY, height: height * 2 / 5,
                  alignItems: 'center',justifyContent: 'flex-end', paddingBottom: height * 1 / 8}}>
                  <Text style={styles.text}>هیچ ابزارهوشمندی وجود ندارد!</Text>
                  <Text style={styles.text}>برای افزودن ابزار کلیک کنید</Text>
                  <View style={{width: 110, height: 100, borderRadius: 100, backgroundColor: COLOR_PRIMARY_MOST_LIGHT, marginTop: 30, marginBottom: -150}}/>
                </View>

                <View style={{width: width, height: height * 1/8}}>
                  <Fab
                      emptyState
                      onPress={() => this.addVehicleHandler()}
                      icon={'add'}
                      iconColor={'white'}
                  />
                </View>
              </View>
            </View>
          }
        />
        <ExitModal
          showSnake={props.showSnake}
          onExit={() => {
            props.navigation.closeDrawer();
            props.signOut();
          }}
          onDismiss={() => {
            props.dismissExit();
            props.navigation.closeDrawer();
          }}
        />
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    loading: state.user.loading,
    // vehicles: state.user.vehicles,
    vehicles: [{}, {}, {}],
    showSnake: state.loading.showSignOut,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    signOut: () => dispatch(actions.auth.logout()),
    showAssertionOverlay: (
      acceptCallBack,
      message,
      title,
      acceptTitle,
      rejectTitle,
      rejectCallBack
    ) =>
      dispatch(
        actions.actionBase.showAssertionOverlay(
          acceptCallBack,
          message,
          title,
          acceptTitle,
          rejectTitle,
          rejectCallBack
        )
      ),
    dismissExit: () => dispatch(actions.actionBase.hideSignOutOverlay()),
    getUserInfo: () => dispatch(actions.user.getUserInfo()),
    selectVehicle: (vehicle) => dispatch(actions.user.selectVehicle(vehicle)),
    deleteVehicle: (id, successCallback, failureCallback) =>
      dispatch(actions.userVehicle.deleteVehicle(id, successCallback, failureCallback)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);

const styles = StyleSheet.create({
  view: {
    backgroundColor: COLOR_PRIMARY,
    flex: 1,
  },
  container: {
    backgroundColor: COLOR_PRIMARY_MOST_LIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },
  leftSwipeItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#27ae60',
    padding: 10,
    paddingEnd: 15,
    marginBottom: 15,
    borderRadius: 10,
  },
});
