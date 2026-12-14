import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

type Props = {
  source: ImageSourcePropType;
  children?: React.ReactNode;
  style?: ViewStyle;
  backgroundStyle?: ImageStyle;
};

const BackgroundView = ({
  source,
  children,
  style,
  backgroundStyle,
}: Props) => {
  return (
    <View style={[styles.container, style]}>
      <Image
        source={source}
        style={[styles.background, backgroundStyle]}
        resizeMode="cover"
      />
      {children}
    </View>
  );
};

export default BackgroundView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFill,
    width: undefined,
    height: undefined,
  },
});
