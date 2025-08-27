import React, { useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "@hooks/useTheme";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  interpolate,
  withRepeat,
} from "react-native-reanimated";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";

// Getting the dimensions of the window
const { width, height } = Dimensions.get("window");

// Define the type for the SplashScreen props
interface SplashScreenProps {
  onFinish?: () => void; // onFinish is an optional function
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { theme } = useTheme();

  // Animation shared values
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  const truckX = useSharedValue(-100);
  const taglineOpacity = useSharedValue(0);
  const loadingProgress = useSharedValue(0);
  const waveOffset = useSharedValue(0);

  useEffect(() => {
    // Logo animation
    logoOpacity.value = withDelay(300, withTiming(1, { duration: 800 }));
    logoScale.value = withDelay(
      300,
      withTiming(1, {
        duration: 800,
        easing: Easing.out(Easing.back(1.2)),
      })
    );

    // Truck animation
    truckX.value = withDelay(
      1000,
      withTiming(width + 100, {
        duration: 3000,
        easing: Easing.inOut(Easing.cubic),
      })
    );

    // Tagline fade in
    taglineOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));

    // Loading bar animation
    loadingProgress.value = withDelay(
      1200,
      withTiming(1, {
        duration: 2500,
        easing: Easing.inOut(Easing.quad),
      })
    );

    // Wave animation
    waveOffset.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );

    // Navigate to the next screen after animations
    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  // Animated styles
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const truckStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: truckX.value },
      { rotateY: truckX.value > width / 2 ? "180deg" : "0deg" },
    ],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [
      { translateY: interpolate(taglineOpacity.value, [0, 1], [10, 0]) },
    ],
  }));

  const progressBarStyle = useAnimatedStyle(() => ({
    width: `${loadingProgress.value * 100}%`,
  }));

  const waveStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(waveOffset.value, [0, 1], [0, -width / 2]) },
    ],
  }));

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.secondary }]}
    >
      <StatusBar style="light" />

      {/* Top wave decoration */}
      <Animated.View style={[styles.waveContainer, styles.topWave, waveStyle]}>
        <View
          style={[
            styles.wave,
            { backgroundColor: theme.colors.primary, opacity: 0.1 },
          ]}
        />
      </Animated.View>

      {/* Logo and company name */}
      <View style={styles.contentContainer}>
        <Animated.Image
          source={require("../../assets/images/sdl-logo-full.png")}
          style={[styles.logo, logoStyle]}
          resizeMode="contain"
        />

        <Animated.Text
          style={[
            styles.companyName,
            taglineStyle,
            {
              color: theme.colors.surface,
              fontSize: theme.typography.fontSize.lg,
            },
          ]}
        >
          SafeDispatch Logistics
        </Animated.Text>

        <Animated.Text
          style={[
            styles.tagline,
            taglineStyle,
            {
              color: theme.colors.surfaceVariant,
              fontSize: theme.typography.fontSize.md,
            },
          ]}
        >
          Your Cargo, Our Priority
        </Animated.Text>

        {/* Loading bar */}
        <View
          style={[
            styles.progressBarContainer,
            { backgroundColor: theme.colors.surfaceVariant, opacity: 0.3 },
          ]}
        >
          <Animated.View
            style={[
              styles.progressBar,
              progressBarStyle,
              { backgroundColor: theme.colors.primary },
            ]}
          />
        </View>
      </View>

      {/* Truck animation */}
      <Animated.Text style={[styles.truck, truckStyle]}>
        <MaterialIcons
          name="local-shipping"
          size={84}
          color={theme.colors.primary}
        />
      </Animated.Text>

      {/* Bottom wave decoration */}
      <Animated.View
        style={[styles.waveContainer, styles.bottomWave, waveStyle]}
      >
        <View
          style={[
            styles.wave,
            { backgroundColor: theme.colors.primary, opacity: 0.1 },
          ]}
        />
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  contentContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    width: "100%",
  },
  logo: {
    width: 240,
    height: 90,
    marginBottom: 16,
  },
  companyName: {
    textAlign: "center",
    fontWeight: "700",
    marginBottom: 8,
  },
  tagline: {
    textAlign: "center",
    fontWeight: "500",
    marginBottom: 32,
  },
  truck: {
    fontSize: 48,
    position: "absolute",
    bottom: 100,
  },
  progressBarContainer: {
    width: "80%",
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    width: 0,
  },
  waveContainer: {
    position: "absolute",
    width: width * 2,
    height: height / 6,
    overflow: "hidden",
  },
  topWave: {
    top: 0,
  },
  bottomWave: {
    bottom: 0,
  },
  wave: {
    width: "100%",
    height: "100%",
    borderRadius: width,
  },
});

export default SplashScreen;
