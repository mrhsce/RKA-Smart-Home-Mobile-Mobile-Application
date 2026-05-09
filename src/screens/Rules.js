import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import Toolbar from '../components/Toolbar';
import { connect } from 'react-redux';
import { RULES } from '../constants/constants';

const Reserves = ({ navigation }) => {
  let onBackPress = () => {
    navigation.goBack();
    return true;
  };

  let toolbarStyle = {
    start: {
      onPress: onBackPress,
      content: 'chevron-right',
    },
    title: 'قوانین و مقررات',
  };

  return (
    <View style={styles.container}>
      <Toolbar customStyle={toolbarStyle} />
      <FlatList
        keyExtractor={(item, index) => index.toString()}
        data={RULES}
        style={styles.flatList}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            {item.title && <Text style={styles.itemTitle}>{item.title}</Text>}
            <Text style={styles.itemText}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
};

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(Reserves);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  flatList: {
    paddingTop: 20,
    paddingHorizontal: 15,
  },
  itemContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  itemTitle: {
    flex: 1,
    color: 'black',
    alignSelf: 'flex-start',
    fontFamily: 'Bold',
    fontSize: 20,
  },
  itemText: {
    flex: 1,
    color: 'black',
    alignSelf: 'flex-start',
    fontSize: 14,
    marginBottom: 20,
  },
});
