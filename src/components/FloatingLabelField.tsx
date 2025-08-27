import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@hooks/useTheme';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Animated, Pressable, Switch, Text, TextInput, View } from 'react-native';

type InputType = 'text' | 'number' | 'select' | 'checkbox' | 'password';

interface FloatingLabelFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  type?: InputType;
  options?: { label: string; value: any }[];
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  loading?: boolean;
  secureTextEntry?: boolean;
}

function FloatingLabelField<T extends FieldValues>({
  name,
  control,
  label,
  type = 'text',
  options = [],
  loading = false,
  placeholder,
  ...rest
}: FloatingLabelFieldProps<T>) {
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const labelAnim = useState(new Animated.Value(0))[0];

  const animateLabel = (focus: boolean, hasValue: boolean) => {
    Animated.timing(labelAnim, {
      toValue: focus || hasValue ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => {
        animateLabel(isFocused, !!value);

        const labelStyle = {
          left: 12,
          paddingHorizontal: labelAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 4],
          }),
          top: labelAnim.interpolate({
            inputRange: [-0.1, 1],
            outputRange: [14, -8],
          }),
          color: error ? theme.colors.error : theme.colors.textPrimary,
          fontSize: labelAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
          }),
        };

        return (
          <View className="mb-4">
            <View
              className={`relative rounded-md border bg-white ${error ? 'border-red-600' : 'border-gray-300'} ${loading ? 'bg-gray-200 opacity-60' : ''}`}>
              {(type === 'text' || type === 'number' || type === 'password') && (
                <>
                  <Animated.Text className={`absolute bg-white px-1`} style={labelStyle}>
                    {label}
                  </Animated.Text>
                  <TextInput
                    className="h-12 px-3 pt-4 text-base"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                      setIsFocused(false);
                      onBlur();
                    }}
                    placeholder={isFocused ? placeholder || label : ''}
                    onChangeText={onChange}
                    value={value ?? ''}
                    keyboardType={type === 'number' ? 'numeric' : 'default'}
                    editable={!loading}
                    secureTextEntry={type === 'password' && !showPassword}
                    autoCapitalize="none"
                    {...rest}
                  />
                  {type === 'password' && (
                    <Pressable
                      onPress={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-3">
                      <MaterialCommunityIcons
                        name={showPassword ? 'eye-off' : 'eye'}
                        size={20}
                        color={error ? theme.colors.error : '#888'}
                      />
                    </Pressable>
                  )}
                </>
              )}

              {type === 'select' && (
                <Picker
                  selectedValue={value}
                  onValueChange={onChange}
                  enabled={!loading}
                  style={{ height: 48 }}>
                  <Picker.Item label="Select..." value="" />
                  {options.map((opt) => (
                    <Picker.Item key={opt.value} label={opt.label} value={opt.value} />
                  ))}
                </Picker>
              )}

              {type === 'checkbox' && (
                <View className="my-2 flex-row items-center">
                  <Switch value={!!value} onValueChange={onChange} disabled={loading} />
                </View>
              )}
            </View>

            {error?.message && <Text className="mt-1 text-sm text-red-600">{error.message}</Text>}
          </View>
        );
      }}
    />
  );
}

export default FloatingLabelField;
