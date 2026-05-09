import React from 'react';
import { StyleSheet, View, ScrollView, Dimensions, Text } from 'react-native';
import { Icon } from '../../components';
import { PRIVACY_STATEMENT } from '../../constants/constants';
import Modal from 'react-native-modal';
const { width } = Dimensions.get('window');

export default ({ isVisible, toggleModal }) => (
  <View>
    {isVisible && (
      <Modal isVisible={isVisible} onBackdropPress={toggleModal} onBackButtonPress={toggleModal}>
        <View
          style={{
            backgroundColor: 'white',
            elevation: 7,
            borderRadius: 10,
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              margin: 10,
              marginBottom: 0,
            }}
          >
            <Icon.Button
              style={{ marginTop: -10 }}
              name='close'
              size={30}
              backgroundColor={'#FFF'}
              color={'red'}
              onPress={toggleModal}
            ></Icon.Button>
          </View>
          <ScrollView style={{ paddingHorizontal: 10 }}>
            <Text
              style={{
                flex: 1,
                color: 'black',
                alignSelf: 'flex-start',
                marginBottom: 10,
              }}
            >
              {PRIVACY_STATEMENT}
            </Text>
          </ScrollView>
        </View>
      </Modal>
    )}
  </View>
);

const styles = StyleSheet.create({});
