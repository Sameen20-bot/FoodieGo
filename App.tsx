import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Intro from "./src/screens/Intro";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}}>
        <Intro />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
