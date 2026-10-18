import { View, Text ,Pressable} from 'react-native'
import {useTheme} from '../../store/useTheme'

export default function Apperance() {
  const { colors, fSize, spacing, setTheme, themeMode } = useTheme();
    return (
        <View
            style={{
                margin: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            <Pressable
                style={{
                    borderWidth: 1,
              
borderColor: themeMode === 'light' ? colors.ink : colors.rule,
backgroundColor: themeMode === 'light' ? colors.surface2 : colors.bg,
            
                
                    width: 95,
                    height: 95,
                    margin: 10,
                    justifyContent: "center",
                    alignItems: "center",
                }}
                onPress={() => setTheme('light')}
            >
                <Text style
                    ={{ fontSize: 15, color: colors.ink }}>Light</Text>
            </Pressable>

            <Pressable
                style={{
                    borderWidth: 1,
         borderColor: themeMode === 'dark' ? colors.ink : colors.rule,
backgroundColor: themeMode === 'dark' ? colors.surface2 : colors.bg,
                    width: 95,
                    height: 95,
                    justifyContent: "center",
                    alignItems: "center",
                }}
           onPress={() => setTheme('dark')}
            >
                <Text style
                    ={{ fontSize: 15, color: colors.ink }}>Dark</Text>
            </Pressable>

            <Pressable
                style={{
                    borderWidth: 1,
                   borderColor: colors.rule,
backgroundColor: colors.bg,
                    width: 95,
                    height: 95,
                    justifyContent: "center",
                    alignItems: "center",

                }}
            >
                <Text style
                    ={{ fontSize: 15, color: colors.ink }}>System</Text>
            </Pressable>
        </View>
    )
}



