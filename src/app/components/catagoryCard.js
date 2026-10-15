import Ionicons from '@expo/vector-icons/Ionicons';
import { View, Text } from "react-native";
import { useTheme } from "../../store/useTheme";

export default function CatagoryCard({ category }) {
  const { colors, fSize, spacing } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: spacing.m,
        backgroundColor: colors.bg,
      }}
    >
    
      <View
        style={{
          width: 38,
          height: 38,
          borderWidth: 1,
          borderColor: colors.ruleStrong,
          alignItems: "center",
          justifyContent: "center",
          marginRight: spacing.m,
        }}
      >
        <Text
          style={{
            color: colors.ink,
            fontSize: fSize.xs,
            fontWeight: "700",
          }}
        >
          {category.code}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text
          numberOfLines={1}
          style={{
            color: colors.ink,
            fontSize: fSize.m,
            fontWeight: "700",
          }}
        >
          {category.title}
        </Text>

        <Text
          numberOfLines={1}
          style={{
            color: colors.ink,
            fontSize: fSize.xs,
            marginTop: spacing.xs,
          }}
        >
          {category.description}
        </Text>
      </View>

     
      <Text
        style={{
          color: colors.ink,
          fontSize: fSize.xs,
          marginLeft: spacing.s,
        }}
      >
        {category.count}
      </Text>

      <Ionicons
  name="chevron-forward"
  size={20}
  color={colors.ink}
/>
    </View>
  );
}
