import React, { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useStore } from '@hooks/useStore';
import { useTheme } from '@hooks/useTheme';
import { router } from 'expo-router';
import { observer } from 'mobx-react-lite';
import { useForm } from 'react-hook-form';
import { MaterialIcons } from '@expo/vector-icons';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { z } from 'zod';
import Button from '@components/Button';
import FloatingLabelField from '@components/FloatingLabelField';
import Toast from 'react-native-toast-message';

const SignInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type SignInFormValues = z.infer<typeof SignInSchema>;

function LoginScreen() {
  const { theme } = useTheme();
  const { authStore } = useStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: SignInFormValues) => {
    authStore.login({ email: data.email, password: data.password });
  };

  useEffect(() => {
    if (authStore.isLoggedIn && authStore.authState.isSuccess) {
      Toast.show({
        type: 'success',
        text1: 'Login Successful',
        text2: 'Welcome back!',
      });
    }

    if (authStore.authState.isError) {
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: authStore.authState.isError as string,
      });
    }
  }, [authStore.authState.isLoading]);

  useEffect(() => {
    if (authStore.isLoggedIn) {
      router.replace('/');
    }
  }, [authStore.isLoggedIn]);

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, padding: 16 }}
      keyboardShouldPersistTaps="handled"
      className="flex-1 bg-secondary">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, justifyContent: 'center' }}>
        <View className="rounded-lg bg-white p-6 shadow-md">
          <Text className="mb-6 text-center font-bold text-3xl text-textSecondary">Sign In</Text>
          <FloatingLabelField
            name="email"
            control={control}
            label="Email"
            placeholder="Enter your email"
            keyboardType="email-address"
            type="text"
            loading={authStore.authState.isLoading}
          />

          <FloatingLabelField
            name="password"
            control={control}
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            type="password"
            loading={authStore.authState.isLoading}
          />

          <Button
            title="Log In"
            variant="primary"
            onPress={handleSubmit(onSubmit)}
            loading={authStore.authState.isLoading}
            className="mt-4">
            <MaterialIcons name="login" size={20} color="white" />
          </Button>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

export default observer(LoginScreen);
