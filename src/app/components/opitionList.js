import React from "react";
import { StyleSheet, View, ScrollView, Text } from "react-native";
import Icon from "./icon";
import useTheme from "../../store/useTheme";
const OptionList = ({ preferences }) => {
  const { colors, spacing, fSize } = useTheme();
  return (
    <ScrollView
      style={{
        margin: spacing.l,
        backgroundColor: colors.surfaceBg,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
      }}
      showsVerticalScrollIndicator={false}
    >
      {preferences.map((pref, index) => (
        <View
          key={index}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: colors.bg,
            padding: spacing.m,
            borderBottomWidth: index === preferences.length - 1 ? 0 : 1,
            borderColor: colors.surface2,
          }}
        >
          <Icon
            name={pref.iconName}
            color={colors.ink}
            action={pref.action}
          />
          <View
            style={{ alignItems: "flex-start", flex: 1, marginLeft: spacing.m }}
          >
            <Text
              style={{
                fontSize: 17,
                color: colors.ink,
             
              }}
            >
              {pref.label}
            </Text>
            <Text
              style={{ fontSize: 12, color: colors.dim }}
            >
              {pref.status}
            </Text>
          </View>
          <Icon
            name="chevron-forward-outline"
            color={colors.dim}
            action={pref.action}
            iconBackground={'transparent'}
            style={{ marginLeft: "auto" }}
            
          />
        </View>
      ))}
    </ScrollView>
  );
};
export default OptionList;