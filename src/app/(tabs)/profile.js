import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/header";
import { useTheme } from "../../store/useTheme";
import ProfileCard from "../components/ProfileCard";
import {preferences} from "../../data/settingOpitions"
import OptionList from "../components/opitionList";
import Apperance from "../components/apperance";
import {api} from "../../../convex/_generated/api";
import {useQuery} from "convex/react";



export default function Profile() {
        const user = useQuery(api.users.getUserByEmail, {
  email: "johndoe@gmail.com",
});


  const { colors, fSize, spacing, toggleTheme } = useTheme();
  const styles = createStyles(colors, fSize, spacing);
  if(!user){
  return (
    <SafeAreaView style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Loading...</Text>
    </SafeAreaView>
  )
}
  return (
    <SafeAreaView style={styles.container}>
      <Header header="Profile" />
      <ProfileCard person={user}/>
      <Apperance/>
      <View>
        <OptionList preferences={preferences}/>
      </View>

    </SafeAreaView>
  );
}
const createStyles = (colors, fSize, spacing) => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    color: colors.ink,
  
  },
  
});
