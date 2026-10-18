import { View, Text, Pressable, StyleSheet, Image } from 'react-native'
import {useTheme} from '../../store/useTheme';
export default function ProfileCard({ person }) {
  const { colors, fSize, spacing } = useTheme();
  return (
    <View style={[styles.container,{ borderColor: colors.surface2,}]}>
      <View style={styles.profilepicture}>
        <Image
          source={{ uri: person.imageUrl }}
          style={{
            width: 50,
            height: 50,
            // borderRadius: 30,


          }}
        />
      </View>
      <View style={styles.personalinfo}>
        <Text style={{ fontWeight: "800", fontSize: 20, color:colors.ink}}> {person.name}</Text>
        <Text style={{fontSize:18,opacity:0.5, color:colors.ink}}>{person.email}</Text>
      </View>
      {/* <View style={styles.separator} /> */}

    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginTop: 15,
    borderBottomWidth:1,
    paddingBottom:15,
    
  },
  profilepicture: {

    paddingHorizontal: 6,
    paddingVertical: 4,
    marginLeft: 10
  },
  personalinfo: {
    marginLeft: 10,
    paddingHorizontal: 6,
    // paddingVertical: 4,
  },

});