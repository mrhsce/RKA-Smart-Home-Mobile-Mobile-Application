import {
  Animated,
  Image,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { PureComponent } from 'react';
import images from '../../assets/images';
import Icon from 'react-native-vector-icons/AntDesign';

class Content extends PureComponent {
  constructor(props) {
    super(props);
    this.init = false;
    this.animatedFromBottom = new Animated.Value(0);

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

    this.state = {
      keyboardSpace: 0,
      value: null,
    };

    const { type = 'error', title, message } = props;

    switch (type) {
      case 'success':
        this.title = 'بسیار خب!';
        this.message = 'عملیات با موفقیت انجام شد';
        this.titleColor = '#00A28C';
        this.messageColor = '#1CC4AD';
        this.image = images.bg_ntf_Success;
        this.timeOut = 4000;
        break;
      case 'warning':
        this.title = 'عجیبه!';
        this.message = 'خطایی رخ داده، لطفا دوباره سعی کنید';
        this.titleColor = '#C73618';
        this.messageColor = '#FF9D88';
        this.image = images.bg_ntf_Warning;
        this.timeOut = 6000;
        break;
      case 'error':
        this.title = 'خطایی رخ داد!';
        this.message = 'متاسفانه اینکار انجام نشد';
        this.titleColor = '#B28600';
        this.messageColor = '#FFC107';
        this.image = images.bg_ntf_Error;
        this.timeOut = 9000;
        break;
    }

    if (title) {
      this.title = title;
    }

    if (message) {
      this.message = message;
    }
  }

  componentWillUnmount() {
    this.keyboardDidShowListener.remove();
    this.keyboardDidHideListener.remove();
  }

  componentDidMount() {
    this.animateSnake(true, () => {});

    setTimeout(
      function () {
        this.animateSnake(false, this.props.onClose);
      }.bind(this),
      this.timeOut
    );
  }

  animateSnake(open, fn) {
    Animated.timing(this.animatedFromBottom, {
      toValue: open ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start(fn);
  }

  render() {
    const { onClose } = this.props;
    const { keyboardSpace } = this.state;
    const animateTranslateY = this.animatedFromBottom.interpolate({
      inputRange: [0, 1],
      outputRange: [200, 0],
    });

    return (
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.subContainer,
            {
              transform: [{ translateY: animateTranslateY }],
              bottom: Platform.OS === 'ios' ? keyboardSpace : 0,
            },
          ]}
        >
          <View style={styles.actionIcon}>
            <Image source={this.image} style={styles.img} />

            <TouchableWithoutFeedback onPress={() => this.animateSnake(false, onClose)}>
              <View style={styles.button}>
                <Icon name='closecircleo' size={20} color={'#BFACAC'} />
              </View>
            </TouchableWithoutFeedback>

            <Text style={[styles.text, { color: this.titleColor }]}>{this.title}</Text>

            <Text style={[styles.text2, { color: this.messageColor }]}>{this.message}</Text>
          </View>
        </Animated.View>
      </View>
    );
  }
}

export default class ToastCard extends PureComponent {
  render() {
    const { visible, type, title, message, onClose } = this.props;
    return (
      <View>
        {visible && <Content onClose={onClose} type={type} title={title} message={message} />}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: -30,
    width: '100%',
  },
  subContainer: {
    minHeight: 120,
    maxHeight: 120,
    position: 'absolute',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    start: 0,
    end: 0,
  },
  img: {
    position: 'absolute',
    end: 0,
    top: 0,
    height: 58,
    width: 58,
  },
  text: {
    fontSize: 14,
    fontFamily: 'ExtraBold',
    position: 'absolute',
    end: 52,
    top: 1,
  },
  text2: {
    fontSize: 10,
    fontFamily: 'Regular',
    position: 'absolute',
    end: 57,
    bottom: 8,
  },
  button: {
    position: 'absolute',
    start: 2,
    padding: 10,
  },
  actionIcon: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'white',
    height: 60,
    backgroundColor: 'white',
    marginHorizontal: 24,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 4,
  },
});
