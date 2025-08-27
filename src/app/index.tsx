import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@hooks/useTheme';
import Button from '@components/Button';
import { useStore } from '@hooks/useStore';
import { useEffect } from 'react';
import Toast from 'react-native-toast-message';
import { observer } from 'mobx-react-lite';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

function HomeScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { authStore } = useStore();

  useEffect(() => {
    if (!authStore.isLoggedIn && authStore.authState.isSuccess) {
      Toast.show({ type: 'success', text1: 'Logged out successfully' });
    }
    if (!authStore.isLoggedIn && authStore.authState.isError) {
      Toast.show({
        type: 'error',
        text1: 'Logout Failed',
        text2: authStore.authState.isError as string,
      });
    }
  }, [authStore.authState.isLoading]);

  const dashboardItems = [
    { title: 'My Deliveries', icon: 'local-shipping', action: () => router.push('/deliveries') },
    { title: 'Earnings', icon: 'attach-money', action: () => router.push('/earnings') },
    { title: 'Map', icon: 'map', action: () => router.push('/map') },
    { title: 'Profile', icon: 'account-circle', action: () => router.push('/profile') },
    { title: 'Settings', icon: 'settings', action: () => router.push('/settings') },
  ];

  return (
    <SafeAreaView style={{ flexGrow: 1, backgroundColor: theme.colors.secondaryLight }}>
      <ScrollView style={{ flex: 1 }}>
        <View className="items-center rounded-b-3xl px-6 pb-4 pt-12 ">
          <Text className="text-center font-bold text-2xl text-white">Welcome Back!</Text>
          <Text className="mt-1 text-center text-white">
            SafeDispatch Logistics Delivery Partner
          </Text>
        </View>

        <View className="mt-4 px-4">
          <Text className="mb-4 text-lg font-semibold text-textPrimary">Dashboard</Text>
          <View style={{ flex: 1, flexWrap: 'wrap', flexDirection: 'row' }}>
            {dashboardItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{ width: '45%', margin: '2.5%' }}
                className="mb-4 items-center justify-center rounded-xl bg-white p-6 shadow-md"
                onPress={item.action}>
                <MaterialIcons name={item.icon as any} size={32} color={theme.colors.primary} />
                <Text className="mt-3 text-center font-medium text-textPrimary">{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="mb-10 mt-4 flex-row justify-between px-6">
          <Button
            title="Logout"
            loading={authStore.authState.isLoading}
            onPress={() => authStore.logout()}
            variant="secondary"
            className="mr-2 flex-1"
          />
          <Button
            title="Login"
            onPress={() => router.replace('/login')}
            variant="primary"
            className="ml-2 flex-1"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default observer(HomeScreen);
