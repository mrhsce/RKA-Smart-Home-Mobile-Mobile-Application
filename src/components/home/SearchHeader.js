import React from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import { connect } from 'react-redux';
import { Searchbar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import IconFeather from 'react-native-vector-icons/Feather';
import IconApp from '../Icon';
import { COLOR_PRIMARY, COLOR_PRIMARY_WHITE } from '../../constants/colors';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const SearchHeader = ({
  searchTerm,
  onMenuPress,
  onNotificationPress,
  onChangeSearchTerm,
  onFavoritePress,
                        showSearchView,
}) => (
  <View style={{ backgroundColor: COLOR_PRIMARY }}>
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
        <TouchableOpacity onPress={onMenuPress} style={styles.button}>
          <Icon
            name='menu'
            style={{ marginTop: -10, color: COLOR_PRIMARY_WHITE }}
            color={'#797979'}
            size={40}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={onNotificationPress} style={styles.button}>
          <IconFeather
            style={{ color: COLOR_PRIMARY_WHITE }}
            name='bell'
            color={'#797979'}
            size={30}
          />
        </TouchableOpacity>
      </View>
      <View style={{width: '100%', flexDirection: 'row'}}>

        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center', marginEnd: 15}}>
          <Icon
              style={{ color: COLOR_PRIMARY_WHITE, borderColor: COLOR_PRIMARY_WHITE, borderWidth: 1, borderRadius: 50, padding: 5 }}
              name='home'
              color={'#797979'}
              size={22}
          />
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12 }}>خانه</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center', marginEnd: 15}}>
          <FontAwesome
              style={{ color: COLOR_PRIMARY_WHITE, borderColor: COLOR_PRIMARY_WHITE, borderWidth: 1, borderRadius: 50, padding: 5 }}
              name='building'
              color={'#797979'}
              size={22}
          />
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12 }}>اداره</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center'}}>
          <MaterialCommunityIcons
              style={{ color: COLOR_PRIMARY_WHITE, borderColor: COLOR_PRIMARY_WHITE, borderWidth: 1, borderRadius: 50, padding: 5 }}
              name='home-modern'
              color={'#797979'}
              size={22}
          />
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12 }}>ویلا</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <IconApp
              style={{ color: COLOR_PRIMARY_WHITE, marginStart: 20 }}
              name='add'
              color={'#797979'}
              size={30}
          />
        </TouchableOpacity>
      </View>
      <View style={{width: '100%', flexDirection: 'row', marginTop: 15, marginBottom: 10}}>
        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', borderRadius: 50,
          borderWidth: 1, borderColor: 'white', paddingHorizontal: 10, paddingVertical: 2,  marginEnd: 15}}>
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12, marginStart: 5 }}>اتاق خواب</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', borderRadius: 50,
          borderWidth: 1, borderColor: 'white', paddingHorizontal: 10, paddingVertical: 2,  marginEnd: 15}}>
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12, marginStart: 5 }}>اتاق نشیمن</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', borderRadius: 50,
          borderWidth: 1, borderColor: 'white', paddingHorizontal: 10, paddingVertical: 2,  marginEnd: 15}}>
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12, marginStart: 5 }}>راهرو</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', borderRadius: 50,
          borderWidth: 1, borderColor: 'white', paddingHorizontal: 10, paddingVertical: 2,  marginEnd: 15}}>
          <Text style={{color: COLOR_PRIMARY_WHITE, fontSize: 12, marginStart: 5 }}>توالت</Text>
        </TouchableOpacity>
      </View>
      {showSearchView &&
          <View
              style={{
                flexDirection: 'row',
                marginHorizontal: 30,
                marginVertical: 20,
                alignItems: 'center',
              }}
          >
            <View style={styles.searchBar}>
              <Searchbar
                  iconColor={COLOR_PRIMARY}
                  placeholderTextColor={COLOR_PRIMARY}
                  style={{ height: 40, marginEnd: 20, borderRadius: 20, fontFamily: 'Bold'}}
                  placeholder='جستجوی ابزار...'
                  onChangeText={onChangeSearchTerm}
                  value={searchTerm}
                  lightTheme
              />
            </View>
            <TouchableOpacity onPress={onFavoritePress} style={{}}>
              <IconFeather
                  style={{ color: COLOR_PRIMARY_WHITE }}
                  name='star'
                  color={'#797979'}
                  size={25}
              />
            </TouchableOpacity>
          </View>
      }

    </View>
  </View>
);

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(SearchHeader);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    marginHorizontal: 30,
    marginTop: 10,
  },
  button: {
    marginTop: 7,
    marginStart: 5,
    marginEnd: 10,
  },
  searchBar: {
    flex: 1,
  },
  location: {
    marginTop: 10,
    marginStart: 5,
    marginEnd: 7,
  },
});
