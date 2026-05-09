import React, { PureComponent } from 'react';
import { View } from 'react-native';
import Tabs from "../components/Tabs";
import Home from "./Home";
import {connect} from "react-redux";

class MainTabScreen extends PureComponent {
  componentDidMount() {
    this.requestForInformation();

  }

  async requestForInformation() {
  }

  render() {
    return (
      <View style={{ flex: 1 }}>
        <Tabs
          initialRouteName={'Home'}
          tabs={[
            {
                name: 'Options',
              component: Home,
              label: 'تنظیمات',
              icon: 'gear',
            },
            {
              name: 'Screen2',
              component: Home,
              label: 'صفحه دو',
              icon: 'screen_sizes',
            },
            {
              name: 'Home',
              component: Home,
              label: 'پیشخوان',
              icon: 'home',
            },
            {
              name: 'Screen4',
              component: Home,
              label: 'صفحه چهار',
              icon: 'door_open',
            },
            {
              name: 'Add',
              component: Home,
              label: 'افزودن',
              icon: 'add',
            },
          ]}
        />
      </View>
    );
  }
}

const mapStateToProps = (state) => {
  return {
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MainTabScreen);
