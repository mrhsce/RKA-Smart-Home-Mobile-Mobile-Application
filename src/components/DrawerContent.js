import React from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { Drawer } from 'react-native-paper';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

import * as actions from '../store/actions';
import { connect } from 'react-redux';
import Icon from 'react-native-vector-icons/AntDesign';

let menuItems = [
  { label: 'قوانین و مقررات', icon: 'filetext1', action: 'Rules' },
  { label: 'درباره', icon: 'contacts', action: 'About' },
  { label: 'پشتیبانی', icon: 'team', action: 'Support' },
  { label: 'تنظیمات', icon: 'setting', action: 'Setting' },
];

function DrawerContent(props) {
  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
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
                icon={({ color, size }) => <Icon name={item.icon} color={color} size={30} />}
                labelStyle={{
                  fontFamily: 'Bold',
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
      <Drawer.Section style={styles.bottomDrawerSection}>
        <DrawerItem
          icon={({ color, size }) => <Icon name='logout' color={color} size={size} />}
          labelStyle={{
            fontFamily: 'Bold',
          }}
          label='خروج از برنامه'
          onPress={() => props.signOut()}
        />
      </Drawer.Section>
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
    signOut: () => dispatch(actions.actionBase.showSignOutOverlay()),
  };
};

export default connect(null, mapDispatchToProps)(DrawerContent);
