import React, { useState } from "react";
import {
  TextInput,
  Text,
  View,
  Pressable,
  Switch,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type InputType = "text" | "number" | "select" | "checkbox" | "password";

interface CustomFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  type?: InputType;
  options?: { label: string; value: any }[];
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  loading?: boolean;
  secureTextEntry?: boolean;
}

function CustomField<T extends FieldValues>({
  name,
  control,
  label,
  type = "text",
  options = [],
  loading = false,
  ...rest
}: CustomFieldProps<T>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <View className="mb-2">
          {label && <Text className="mb-1 text-gray-800 font-medium">{label}</Text>}

          {type === "password" && (
            <View className="relative">
              <TextInput
                key={showPassword ? "visible" : "hidden"}
                className={`h-12 border rounded-md px-3 text-base bg-white ${error ? 'border-red-600' : 'border-gray-300'} ${loading ? 'bg-gray-200 opacity-60' : ''} pr-10`}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value ?? ""}
                placeholder={label}
                editable={!loading}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                {...rest}
              />
              <Pressable
                onPress={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-3"
              >
                <MaterialCommunityIcons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#888"
                />
              </Pressable>
            </View>
          )}

          {(type === "text" || type === "number") && (
            <TextInput
              className={`h-12 border rounded-md px-3 text-base bg-white ${error ? 'border-red-600' : 'border-gray-300'} ${loading ? 'bg-gray-200 opacity-60' : ''}`}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              keyboardType={type === "number" ? "numeric" : "default"}
              placeholder={label}
              editable={!loading}
              {...rest}
            />
          )}

          {type === "select" && (
            <View
              className={`h-12 border rounded-md ${Platform.OS === 'ios' ? 'p-2' : ''} bg-white ${error ? 'border-red-600' : 'border-gray-300'} ${loading ? 'bg-gray-200 opacity-60' : ''}`}
            >
              <Picker
                selectedValue={value}
                onValueChange={onChange}
                enabled={!loading}
                style={{ flex: 1 }}
              >
                <Picker.Item label="Select..." value="" />
                {options.map((opt) => (
                  <Picker.Item key={opt.value} label={opt.label} value={opt.value} />
                ))}
              </Picker>
            </View>
          )}

          {type === "checkbox" && (
            <View className="flex-row items-center my-2">
              <Switch
                value={!!value}
                onValueChange={onChange}
                disabled={loading}
              />
            </View>
          )}

          {error?.message && (
            <Text className="mt-1 text-red-600 text-sm">{error.message}</Text>
          )}
        </View>
      )}
    />
  );
}

export default CustomField;
