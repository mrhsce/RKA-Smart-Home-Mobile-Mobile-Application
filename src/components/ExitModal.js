import React from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import Modal from 'react-native-modal';
import Icon from './Icon';

const ExitModal = ({ showSnake, onExit, onDismiss }) => (
  <View>
    {showSnake && (
      <Modal isVisible={showSnake} onBackdropPress={onDismiss} onBackButtonPress={onDismiss}>
        <View
          style={{
            backgroundColor: 'white',
            position: 'absolute',
            bottom: 0,
            start: -5,
            end: -5,
            paddingHorizontal: 15,
          }}
        >
          <Icon
            style={{ marginVertical: 20, alignSelf: 'center' }}
            name='exit_to_app'
            size={60}
            backgroundColor={'white'}
            color={'red'}
          ></Icon>

          <Text style={{ fontSize: 16, fontFamily: 'Bold' }}>
            آیا می‌خواهید از حسابتان خارج شوید؟
          </Text>
          <Text style={{ fontSize: 12, color: '#5E5E5E' }}>
            با خروج از حساب کاربری، برای دسترسی دوباره به خدمات باید وارد حساب خود شوید.
          </Text>
          <View
            style={{
              flexDirection: 'row',
              marginVertical: 20,
              justifyContent: 'flex-end',
            }}
          >
            <TouchableOpacity
              style={{
                marginEnd: 20,
                backgroundColor: '#FF4D4F',
                borderRadius: 3,
              }}
              onPress={onExit}
            >
              <Text
                style={{
                  color: 'white',
                  paddingHorizontal: 10,
                  marginTop: 7,
                }}
              >
                خروج
              </Text>
            </TouchableOpacity>
            <Button
              style={{ marginStart: 100, backgroundColor: 'red' }}
              title={'انصراف'}
              onPress={onDismiss}
            ></Button>
          </View>
        </View>
      </Modal>
    )}
  </View>
);

const mapStateToProps = (state) => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(ExitModal);
