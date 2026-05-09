import React, { PureComponent } from 'react';
import { Animated, Text, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import Icon from './Icon';
import { COLOR_PRIMARY, COLOR_PRIMARY_DARK } from '../constants/colors';

export default class Fab extends PureComponent {
  animatedValue = new Animated.Value(1);

  handlePressIn = () => {
    Animated.spring(this.animatedValue, {
      toValue: 0.5,
      useNativeDriver: true,
    }).start();
  };

  handlePressOut = () => {
    Animated.spring(this.animatedValue, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  render() {
    const {
      onPress,
      icon,
      iconColor = COLOR_PRIMARY_DARK,
      title = null,
      style = null,
      emptyState = false,
    } = this.props;
    let viewStyle = {
      ...StyleSheet.absoluteFillObject,
      alignItems: emptyState ? 'center' : 'flex-end',
      justifyContent: 'flex-end',
      flex: 1,
      marginEnd: emptyState ? 0 : 16,
      marginBottom: emptyState ? 5 : 24,
      ...style,
    };
    const animatedStyle = {
      transform: [{ scale: this.animatedValue }],
    };
    return (
      <View pointerEvents='box-none' style={viewStyle}>
        <TouchableWithoutFeedback
          onPressIn={this.handlePressIn}
          onPressOut={this.handlePressOut}
          onPress={onPress}
        >
          <Animated.View
            style={[
              animatedStyle,
              {
                padding: 16,
                backgroundColor: COLOR_PRIMARY,
                elevation: 4,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.8,
                borderRadius: 100,
              },
            ]}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name={icon} size={emptyState ? 50 : 24} color={iconColor} />

              {title && (
                <Text
                  style={{
                    marginStart: 20,
                    fontSize: 16,
                    color: iconColor,
                    fontFamily: 'ExtraBold',
                  }}
                >
                  {title}
                </Text>
              )}
            </View>
          </Animated.View>
        </TouchableWithoutFeedback>
      </View>
    );
  }
}
