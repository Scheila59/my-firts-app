import { View } from "react-native";
import { s } from "./FlexDemo.style";
export function FlexDemo() {
  return (
    <View style={s.container}>
      {/* <View style={s.topZone}></View> */}
      <View style={s.centerSquare}></View>
      {/* <View style={s.bottomZone}></View> */}
    </View>
  );
}
