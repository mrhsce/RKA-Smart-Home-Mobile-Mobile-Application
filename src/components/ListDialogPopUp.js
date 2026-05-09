import React, { PureComponent } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Keyboard,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import Icon from './Icon';
import { COLOR_PRIMARY_DARK, COLOR_PRIMARY_LIGHT } from '../constants/colors';

const { height, width } = Dimensions.get('window');

export default class ListDialogPopUp extends PureComponent {
  constructor(props) {
    super(props);
    this.animatedExpandValue = new Animated.Value(0);
    this.animatedFromBottom = new Animated.Value(0);
    this.height = height - height / 4;
    this.state = {
      keyboardSpace: 0,
      dialogVisible: false,
    };

    //for get keyboard height
    this.keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (frames) => {
      if (!frames.endCoordinates) {
        return;
      }
      this.setState({ keyboardSpace: frames.endCoordinates.height });
    });
    this.keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', (frames) => {
      this.setState({ keyboardSpace: 0 });
    });
  }

  componentDidMount() {
    this.animateExpand(false);
  }

  componentWillUnmount() {
    this.keyboardDidShowListener.remove();
    this.keyboardDidHideListener.remove();
  }

  animateExpand(isExpand) {
    if (!this.props.snake) {
      this.setState({ dialogVisible: isExpand });
    } else if (isExpand) {
      this.setState({ dialogVisible: isExpand });
    }
    Animated.parallel([
      Animated.timing(this.animatedExpandValue, {
        toValue: isExpand ? 1 : 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(this.animatedFromBottom, {
        toValue: isExpand ? 1 : 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() =>
      this.props.snake && !isExpand ? this.setState({ dialogVisible: isExpand }) : {}
    );
  }

  render() {
    const {
      title,
      items,
      itemComponent,
      validation = true,
      disabled,
      selectedItem,
      defaultTitle = '',
      minWidth = 250,
      selectedItemCustom,
      selectedComponentCustom,
      primaryColor = COLOR_PRIMARY_DARK,
      placeholder = '',
      fieldItem,
      onFinish,
      snake,
      styleText,
      hasBorderBottom = true,
    } = this.props;

    const animateTranslateY = this.animatedFromBottom.interpolate({
      inputRange: [0, 1],
      outputRange: [this.height, 0],
    });

    let animateExpandRotate = this.animatedExpandValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '180deg'],
    });

    let selectedTitle = defaultTitle;
    if (selectedItem) {
      if (fieldItem) {
        selectedTitle = selectedItem[fieldItem];
      } else if (selectedItem.title) {
        selectedTitle = selectedItem.title;
      } else if (selectedItem.Title) {
        selectedTitle = selectedItem.Title;
      } else if (selectedItem.name) {
        selectedTitle = selectedItem.name;
      } else if (selectedItem.Name) {
        selectedTitle = selectedItem.Name;
      }
    }
    return (
      <TouchableOpacity
        style={[styles.container, { borderColor: validation ? COLOR_PRIMARY_DARK : primaryColor }]}
        onPress={() => this.animateExpand(true)}
        disabled={disabled}
      >
        {selectedComponentCustom ? (
          selectedComponentCustom
        ) : (
          <View style={[styles.subContainer, { opacity: disabled ? 0.3 : 1 }]}>
            <View style={{ flex: 1 }}>
              {selectedItemCustom ? (
                selectedItemCustom
              ) : selectedTitle ? (
                <Text style={[styles.text, styleText]}>{selectedTitle}</Text>
              ) : (
                <Text
                  style={[
                    styles.text,
                    {
                      alignSelf: 'center',
                      color: '#8A7E7E',
                    },
                    styleText,
                  ]}
                >
                  {placeholder}
                </Text>
              )}
            </View>

            <Animated.View
              style={{
                transform: [{ rotate: animateExpandRotate }],
              }}
            >
              <Icon name='chevron-down' size={24} color={COLOR_PRIMARY_DARK} />
            </Animated.View>
          </View>
        )}
        <Modal
          animationType='fade'
          transparent={true}
          visible={this.state.dialogVisible}
          presentationStyle='overFullScreen'
          onDismiss={onFinish}
          onRequestClose={() => {
            this.animateExpand(false);
          }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: snake ? 'flex-end' : 'center',
              alignItems: 'center',
              backgroundColor: COLOR_PRIMARY_DARK,
            }}
          >
            <TouchableWithoutFeedback onPress={() => this.animateExpand(false)}>
              <View
                style={{
                  flex: 1,
                  ...StyleSheet.absoluteFillObject,
                }}
                pointerEvents={'auto'}
              />
            </TouchableWithoutFeedback>

            <Animated.View
              style={{
                transform: [{ translateY: snake ? animateTranslateY : 0 }],
                backgroundColor: 'white',
                maxHeight: this.height,
                borderBottomStartRadius: snake ? 0 : 10,
                borderBottomEndRadius: snake ? 0 : 10,
                borderTopStartRadius: snake ? 20 : 10,
                borderTopEndRadius: snake ? 20 : 10,
                elevation: 7,
                minWidth: snake ? width : minWidth,
              }}
            >
              <View style={[styles.button, { borderColor: COLOR_PRIMARY_LIGHT }]}>
                <TouchableOpacity onPress={() => this.animateExpand(false)} style={styles.icon}>
                  <Icon
                    style={{
                      marginTop: 20,
                    }}
                    name='close'
                    size={24}
                    color={COLOR_PRIMARY_DARK}
                  />
                </TouchableOpacity>
                <Text style={styles.text2}>{title}</Text>
                {this.props.onFilterInsert && (
                  <TextInput
                    placeholder={
                      this.props.filterPlaceholder ? this.props.filterPlaceholder : 'فیلتر'
                    }
                    placeholderTextColor={COLOR_GRAY}
                    style={styles.textInput}
                    onChangeText={(text) => this.props.onFilterInsert(text)}
                    value={this.props.filterTerm}
                  />
                )}
              </View>
              <FlatList
                style={{ flexGrow: 0 }}
                keyExtractor={(item, index) => index.toString()}
                data={items}
                ListEmptyComponent={
                  <View style={styles.textContainer}>
                    <Text>هیچ موردی وجود ندارد!</Text>
                  </View>
                }
                renderItem={({ item }) => (
                  <TouchableOpacity
                    key={item}
                    onPress={this.select.bind(this, item)}
                    style={{
                      borderBottomWidth: hasBorderBottom ? 1 : 0,
                      borderColor: COLOR_PRIMARY_DARK,
                      marginHorizontal: 24,
                    }}
                  >
                    {itemComponent ? (
                      itemComponent(item)
                    ) : (
                      <View>
                        <Text
                          style={{
                            textAlign: 'center',
                            paddingVertical: 16,
                          }}
                        >
                          {fieldItem ? item[fieldItem] : item.Name}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                )}
              />
            </Animated.View>
          </View>
        </Modal>
      </TouchableOpacity>
    );
  }

  select(item) {
    setTimeout(() => {
      this.props.onValueChange(item);
    }, 410);
    this.animateExpand(false);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    borderWidth: 1,
    justifyContent: 'center',
    borderRadius: 10,
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    flex: 1,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  text: {
    fontFamily: 'Bold',
    marginStart: 8,
    paddingVertical: 8,
    alignSelf: 'center',
  },
  button: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  icon: { paddingHorizontal: 16, height: '100%' },
  text2: {
    fontSize: 20,
    paddingTop: 14,
    paddingBottom: 16,
    alignSelf: 'flex-start',
  },
  textInput: {
    height: 42,
    flex: 1,
    borderWidth: 0.5,
    borderRadius: 10,
    marginEnd: 40,
    marginStart: 40,
    paddingStart: 10,
    textAlign: 'right',
  },
  textContainer: { marginVertical: 50, alignItems: 'center' },
});
