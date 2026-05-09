import React from 'react';
import { StyleSheet } from 'react-native';
import { connect } from 'react-redux';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from "./Icon";
import {COLOR_PRIMARY, COLOR_PRIMARY_DARK, COLOR_PRIMARY_WHITE} from "../constants/colors";
import {AnimatedTabBarNavigator} from "react-native-animated-nav-tab-bar";

const Tab = AnimatedTabBarNavigator();

const Tabs = ({ initialRouteName, tabs }) => (
  <Tab.Navigator
    on
    screenOptions={{ headerShown: false }}
    // appearance={{floating: true,}}
    tabBarOptions={{
      activeTintColor: COLOR_PRIMARY_WHITE,
      activeBackgroundColor: COLOR_PRIMARY,
      inactiveTintColor: "#222222",

    }}
    initialRouteName={initialRouteName}
    backBehavior='none'
  >
    {tabs.map((o) => (
      <Tab.Screen
        key={o.name}
        name={o.name}
        component={o.component}
        options={{
          tabBarLabel: o.label,
          tabBarIcon: o.child
            ? o.child
            : ({ color, focused }) => (
                <Icon
                  style={{ marginTop: 5 }}
                  name={o.icon}
                  color={focused ? COLOR_PRIMARY_WHITE : COLOR_PRIMARY_DARK}
                  size={30}
                />
              ),
        }}
      />
    ))}
  </Tab.Navigator>
);

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(Tabs);

const styles = StyleSheet.create({
  container: {
    height: 60,
    elevation: 30,
    shadowColor: '#000',
    marginTop: 0,
    paddingBottom: 5,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
  },
});
