import React, { PureComponent } from 'react';
import {
  Animated,
  Dimensions,
  LayoutAnimation,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  UIManager,
  View,
} from 'react-native';
import Icon from './Icon';
import {COLOR_PRIMARY, COLOR_PRIMARY_DARK, COLOR_PRIMARY_WHITE} from "../constants/colors";
const { width } = Dimensions.get('window');

export default class Toolbar extends PureComponent {
  constructor(props) {
    super(props);
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental &&
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
    this.animatedExpandValue = new Animated.Value(0);
    this.animatedSearchIconValue = new Animated.Value(0);
    this.animatedCloseSearchIconValue = new Animated.Value(0);
    this.state = {
      showStart: !!props.customStyle.start,
      showSearch: false,
      titleWidth: 0,
    };
  }

  componentDidMount() {
    if (this.props.customStyle.main) this.animateExpand(false);
    if (this.props.customStyle.search) this.animatedSearchIcon(false);
  }

  animateExpand(isExpand) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
    this.setState({ showStart: !isExpand });

    Animated.spring(this.animatedExpandValue, {
      toValue: isExpand ? 1 : 0,
      duration: 500,
      useNativeDriver: true,
    }).start(/*() => isExpand ? this.props.customStyle.main.onPress() : null*/);
  }

  animatedSearchIcon(isOpen) {
    Animated.parallel([
      Animated.timing(this.animatedSearchIconValue, {
        toValue: isOpen ? 1 : 0,
        duration: 400,
      }),
      Animated.timing(this.animatedCloseSearchIconValue, {
        toValue: isOpen ? 0 : 1,
        duration: 400,
      }),
    ]).start(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
      this.setState({ showSearch: isOpen });
    });
  }

  render() {
    const { start, title, main, end,end2, search } = this.props.customStyle;
    const { showStart, showSearch, searchText } = this.state;
    const titleAllowWidth = width - (start ? 56 : 0) - (end ? 56 : 0) - (search ? 56 : 0);
    const titleAllowLength = Math.floor(titleAllowWidth / (search ? 14 : 11));
    if (main) {
      const { isExpand } = this.props;
      if (!isExpand) this.animateExpand(false);
    }

    return (
      <View style={styles.container}>
        <StatusBar backgroundColor={COLOR_PRIMARY} barStyle='light-content' />
        <View style={styles.subContainer}>
          {showStart ? (
            <TouchableOpacity
              onPress={start.onPress}
              style={[styles.actionIcon, { marginTop: 10 }]}
            >
              <Icon name={start.content} size={35} color={COLOR_PRIMARY_WHITE} />
            </TouchableOpacity>
          ) : (
            <View style={{ marginStart: 72 }} />
          )}
          {title && (
            <View style={styles.textContainer}>
              <Text style={[styles.title]}>
                {title.length < titleAllowLength
                  ? title
                  : title.substring(0, titleAllowLength) + '...'}
              </Text>
            </View>
          )}
          {main && (
            <View style={styles.subContainer}>
              <View style={{ flex: 0.5 }} />
              <TouchableOpacity
                onPress={() => {
                  main.onPress();
                  this.animateExpand(true);
                }}
                disabled={!main.onPress}
                style={styles.button}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.text}>{main.title}</Text>
                  <Text style={styles.text2}>{main.subTitle}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          {end2 && (
              <View style={styles.subContainer1}>
                {end2.icon ? (
                    <TouchableOpacity onPress={end2.onPress} style={[styles.actionIcon]}>
                      <Icon
                          name={end2.icon}
                          size={end2.size ? end2.size : 30}
                          color={end2.color ? end2.color : COLOR_PRIMARY_WHITE}
                      />
                    </TouchableOpacity>
                ) : (
                    <View style={styles.subContainer3}>
                      <Text style={styles.text3}>{end2.content1}</Text>
                      <Text style={styles.text4}> {end2.content2}</Text>
                    </View>
                )}
              </View>
          )}
          {end && (
            <View style={styles.subContainer2}>
              {end.icon ? (
                <TouchableOpacity onPress={end.onPress} style={[styles.actionIcon]}>
                  <Icon
                    name={end.icon}
                    size={end.size ? end.size : 30}
                    color={end.color ? end.color : COLOR_PRIMARY_WHITE}
                  />
                </TouchableOpacity>
              ) : (
                <View style={styles.subContainer3}>
                  <Text style={styles.text3}>{end.content1}</Text>
                  <Text style={styles.text4}> {end.content2}</Text>
                </View>
              )}
            </View>
          )}
        </View>
        {showSearch && (
          <View style={[styles.searchContainer]}>
            {search.typeName && (
              <TouchableOpacity style={[styles.searchTypeBtn]} onPress={search.onPressType}>
                <Text
                  style={{
                    color: COLOR_PRIMARY_WHITE,
                  }}
                >
                  {search.typeName.length > 13
                    ? search.typeName.substring(0, 10) + '...'
                    : search.typeName}
                </Text>
              </TouchableOpacity>
            )}
            <TextInput
              style={[styles.textSearch]}
              placeholder='جستجو کنید'
              onChangeText={(searchText) => {
                search.onTextChange(searchText);
                this.setState({ searchText: searchText });
              }}
              maxLength={100}
              multiline={false}
              numberOfLines={1}
              value={searchText}
            />
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR_PRIMARY,
    height: 65,
    elevation: 4,
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  subContainer1: { justifyContent: 'center', alignItems: 'center', marginEnd: 5 },
  subContainer2: { justifyContent: 'center', alignItems: 'center' },
  subContainer3: {
    flexDirection: 'row',
    alignItems: 'center',
    marginEnd: 16,
  },
  button: {
    flexDirection: 'row',
    flex: 2,
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 20,
    alignSelf: 'flex-end',
    fontFamily: 'Bold',
  },
  text2: {
    color: 'white',
    alignSelf: 'flex-end',
    marginBottom: 9,
  },
  text3: {
    color: COLOR_PRIMARY_WHITE,
    fontFamily: 'Bold',
    alignSelf: 'flex-start',
  },
  text4: {
    fontSize: 10,
    color: COLOR_PRIMARY_WHITE,
  },
  textContainer: { paddingTop: 3, flex: 1 },
  title: {
    color: COLOR_PRIMARY_WHITE,
    fontSize: 20,
    fontFamily: 'Medium',
    alignSelf: 'flex-start',
  },
  actionIcon: {
    paddingHorizontal: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    height: 40,
    position: 'absolute',
    bottom: 10,
    start: 8,
    end: 48,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  textSearch: {
    height: 40,
    flex: 1,
    alignSelf: 'flex-start',
    textAlign: 'right',
    fontFamily: 'Medium',
    paddingTop: 8,
    paddingBottom: 5,
    paddingStart: 8,
  },
  searchTypeBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    minWidth: 80,
    maxWidth: 100,
    backgroundColor: COLOR_PRIMARY_WHITE,
    paddingHorizontal: 8,
    borderTopStartRadius: 10,
    borderBottomStartRadius: 10,
  },
});
