import React from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

import * as actions from '../../store/actions';
import { connect } from 'react-redux';
import Icon from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import IconFeather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLOR_PRIMARY, COLOR_PRIMARY_MOST_LIGHT } from '../../constants/colors';

let menuItems = [
  {
    label: 'هشدارها',
    iconComponent: <IconFeather name={'bell'} color={COLOR_PRIMARY} size={30} />,
    action: 'Rules',
  },
  {
    label: 'گزارش‌ها',
    iconComponent: <Ionicons name={'document-text-outline'} color={COLOR_PRIMARY} size={30} />,
    action: 'History',
  },
  {
    label: 'میکروفون',
    iconComponent: <FontAwesome name={'microphone'} color={COLOR_PRIMARY} size={30} />,
    action: 'Caller',
  },
  {
    label: 'حسگرها',
    iconComponent: <MaterialCommunityIcons name={'access-point'} color={COLOR_PRIMARY} size={30} />,
    action: 'Sensors',
  },
  {
    label: 'پیام‌ها',
    iconComponent: <MaterialIcons name={'message'} color={COLOR_PRIMARY} size={30} />,
    action: 'Setting',
  },
  {
    label: 'محدوده‌ها',
    iconComponent: <MaterialIcons name={'fence'} color={COLOR_PRIMARY} size={30} />,
    action: 'Setting',
  },
];

function DrawerContent(props) {
  return (
    <View style={{ flex: 1, backgroundColor: '#40a3e5' }}>
      <View style={{ flex: 1, borderTopEndRadius: 80, overflow: 'hidden' }}>
        <DrawerContentScrollView style={{ backgroundColor: COLOR_PRIMARY_MOST_LIGHT }} {...props}>
          <View style={styles.drawerContent}>
            <Drawer.Section>
              {menuItems.map((item, index) => (
                <DrawerItem
                  key={index}
                  style={[
                    styles.drawerItem,
                    {
                      borderBottomWidth: 0.5,
                      borderTopWidth: 0,
                      borderColor: 'gray',
                      marginTop: 0,
                    },
                  ]}
                  icon={({ color, size }) => {
                    return item.iconComponent ? (
                      item.iconComponent
                    ) : (
                      <Icon name={item.icon} color={color} size={30} />
                    );
                  }}
                  labelStyle={{
                    fontFamily: 'Bold',
                    fontSize: 16,
                    color: COLOR_PRIMARY,
                  }}
                  label={item.label}
                  onPress={() => {
                    props.navigation.navigate(item.action);
                  }}
                />
              ))}
            </Drawer.Section>
          </View>
        </DrawerContentScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  drawerItem: {
    marginEnd: 30,
  },
  bottomDrawerSection: {
    marginBottom: 15,
    borderTopColor: '#f4f4f4',
    borderTopWidth: 1,
  },
});

const mapDispatchToProps = (dispatch) => {
  return {
    // signOut: () => dispatch(actions.actionBase.showSignOutOverlay()),
    signOut: () => dispatch(actions.auth.logout()),
  };
};

export default connect(null, mapDispatchToProps)(DrawerContent);
