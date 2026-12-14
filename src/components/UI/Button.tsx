import { PropsWithChildren } from "react";
import { Pressable, PressableProps, StyleSheet } from "react-native";

type Props = PressableProps & PropsWithChildren;

const Button = ({ children, style, ...props }: Props) => {
  return (
    <Pressable
      style={({ pressed, hovered }) => [
        styles.button,
        typeof style === "function" ? style({ pressed, hovered }) : style,
        pressed && styles.pressed,
      ]}
      {...props}
    >
      {children}
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.6,
  },
});
