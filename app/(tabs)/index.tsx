import { Text } from "react-native";
import { Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Human } from "../../components/Human/Human";

export default function HomeScreen() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Human firstName="Laura" name="Beaugrand" age={25} chenapan="Emile" />
        <Text style={{ fontSize: 40, color: "pink" }}>Salut ! 👋</Text>

        <button title="Cliquez-moi !" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
