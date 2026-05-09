import React, { PureComponent } from 'react';
import { VERSION_NAME } from '../constants/constants';

import { Image, StyleSheet, Text, View } from 'react-native';
import { connect } from 'react-redux';
import Toolbar from '../components/Toolbar';
import images from '../../assets/images';

class About extends PureComponent {
  onBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };

  render() {
    const toolbarStyle = {
      start: {
        onPress: this.onBackPress,
        content: 'chevron-right',
      },
      title: 'درباره برنامه',
    };

    return (
      <View style={{ flex: 1 }}>
        <Toolbar customStyle={toolbarStyle} />
        <View style={styles.container}>
          <Image source={images.ic_launcher} style={styles.icon} />
          {/*<Avatar huge name={'system.png'} />*/}
          <Text style={styles.planeText}>ردباب خودرو آرکا</Text>
          <Text style={styles.appVersion}>نسخه برنامه</Text>
          <Text style={styles.versionName}>{VERSION_NAME}</Text>
        </View>
      </View>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {};
};
const mapStateToProps = (state) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(About);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
    paddingTop: 20,
  },
  planeText: {
    flex: 1,
    marginTop: 10,
    fontSize: 30,
    fontFamily: 'Bold',
  },
  appVersion: {
    flex: 1,
    fontSize: 20,
    marginTop: 30,
  },
  versionName: {
    flex: 1,
    fontSize: 30,
  },
  icon: {
    marginVertical: 20,
    alignSelf: 'center',
    height: 200,
    width: 200,
  },
});
