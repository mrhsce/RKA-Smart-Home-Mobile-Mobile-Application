import React from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import Modal from 'react-native-modal';
import Icon from './Icon';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const ExitModal = ({ showSnake, onAccept, onReject, title, message, acceptTitle, rejectTitle }) => (
  <View>
    {showSnake && (
      <Modal isVisible={showSnake} onBackdropPress={onReject} onBackButtonPress={onReject}>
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
          <FontAwesome
            style={{ marginVertical: 20, alignSelf: 'center' }}
            name='exclamation-triangle'
            size={50}
            backgroundColor={'white'}
            color={'#f1c40f'}
          ></FontAwesome>

          <Text style={{ fontSize: 20, fontFamily: 'Bold' }}>{title}</Text>
          <Text style={{ fontSize: 16, color: '#5E5E5E' }}>{message}</Text>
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
                paddingHorizontal: 20,
                paddingVertical: 10,
                backgroundColor: '#2ecc71',
                borderRadius: 3,
              }}
              onPress={onAccept}
            >
              <Text
                style={{
                  color: 'white',
                  fontFamily: 'Bold',
                  fontSize: 16,
                }}
              >
                {acceptTitle}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                marginEnd: 20,
                paddingHorizontal: 20,
                paddingVertical: 10,
                backgroundColor: '#e74c3c',
                borderRadius: 3,
              }}
              onPress={onReject}
            >
              <Text
                style={{
                  color: 'white',
                  fontFamily: 'Bold',
                  fontSize: 16,
                }}
              >
                {rejectTitle}
              </Text>
            </TouchableOpacity>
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
