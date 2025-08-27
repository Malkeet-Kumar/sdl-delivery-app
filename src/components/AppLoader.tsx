import React, { useEffect } from "react";
import { Stack, useRouter } from "expo-router";
import * as SystemUI from "expo-system-ui";
import { useTheme } from "@hooks/useTheme";
import { useStore } from "@hooks/useStore";
import SplashScreen from "@components/SplashScreen";
import { observer } from "mobx-react-lite";

const AppLoader = () => {
  const { mode, theme } = useTheme();
  const { authStore } = useStore();
  const router = useRouter();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(theme.colors.secondary);
  }, [theme, mode]);

  useEffect(() => {
    if (!authStore.isInitialized) return;
    if (!authStore.isLoggedIn) {
      router.replace("/login");
    }
  }, [authStore.isInitialized, authStore.isLoggedIn]);

  if (!authStore.isInitialized) {
    return <SplashScreen onFinish={() => authStore.init()} />;
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
};

export default observer(AppLoader);
