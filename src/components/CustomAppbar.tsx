import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Button,
  Switch,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@hooks/useTheme";

type UserDetails = {
  userName: string;
  userCode: string;
  userAvatar?: string;
};

type Props = {
  userDetails: UserDetails;
  onMenuPress: () => void;
};

export default function CustomAppBar({ userDetails, onMenuPress }: Props) {
  const insets = useSafeAreaInsets();
  const { theme, toggleTheme, mode } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.leftContainer}>
        <Image
          source={{
            uri: userDetails?.userAvatar || "https://i.pravatar.cc/150?img=3",
          }} // Dynamic avatar
          style={styles.avatar}
        />
        <View>
          <Text
            style={[
              styles.userName,
              {
                color: theme.colors.textPrimary,
                fontSize: theme.typography.fontSize.md,
              },
            ]}
          >
            {userDetails.userName}
          </Text>
          <Text
            style={[
              styles.empCode,
              {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.fontSize.xl,
              },
            ]}
          >
            {userDetails.userCode}
          </Text>
        </View>
      </View>

      <View style={styles.rightContainer}>
        <Switch value={mode == "dark"} onChange={toggleTheme} />
        <TouchableOpacity onPress={onMenuPress}>
          <MaterialIcons
            name="more-vert"
            size={28}
            color={theme.colors.textPrimary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  userName: {
    fontWeight: "600",
  },
  empCode: {
    fontSize: 12,
  },
});
