import React, { PureComponent } from 'react';
import { Dimensions, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { COLOR_PRIMARY, COLOR_PRIMARY_WHITE } from '../constants/colors';
import Toolbar from '../components/Toolbar';
import Feather from 'react-native-vector-icons/Feather';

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
      title: 'میکروفون ' + selectedVehicle?.Vehicle?.Name,
    };

    return (
      <View style={{ flex: 1, backgroundColor: COLOR_PRIMARY }}>
        <Toolbar customStyle={toolbarStyle} />

        <View style={{ alignItems: 'center', paddingTop: 50 }}>
          <Text
            style={{
              backgroundColor: COLOR_PRIMARY_WHITE,
              fontSize: 18,
              fontFamily: 'Bold',
              paddingVertical: 10,
              paddingHorizontal: 40,
              borderRadius: 30,
            }}
          >
            {selectedVehicle?.Vehicle?.SimCard ? selectedVehicle.Vehicle.SimCard : 'بدون شماره'}
          </Text>

          <Text
            style={{
              color: COLOR_PRIMARY_WHITE,
              marginTop: 60,
              marginHorizontal: 30,
              textAlign: 'center',
            }}
          >
            جهت شنیدن صدای میکروفون باید با شماره بالا تماس بگیرید. با لمس دکمه زیر به صفحه
            تماس‌گیری هدایت می‌شوید.
          </Text>

          <TouchableOpacity
            style={{
              width: 150,
              height: 150,
              marginTop: 100,
              borderRadius: 100,
              backgroundColor: COLOR_PRIMARY_WHITE,
              alignItems: 'center',
              justifyContent: 'center',
              padding: 10,
              elevation: 2,
              paddingStart: 20,
              paddingTop: 20,
            }}
            onPress={() => Linking.openURL(`tel:${selectedVehicle.Vehicle.SimCard}`)}
          >
            <Feather name='phone-call' size={70} color={COLOR_PRIMARY} />
          </TouchableOpacity>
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
