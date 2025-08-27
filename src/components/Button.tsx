import React from 'react';
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outlined';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  disabled,
  loading,
  children,
  className,
  ...props
}) => {
  // Variant styles
  const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    ghost: 'bg-transparent',
    outlined: 'border border-blue-600 bg-transparent',
  };

  const textVariantClasses: Record<ButtonVariant, string> = {
    primary: 'text-white',
    secondary: 'text-white',
    ghost: 'text-blue-600',
    outlined: 'text-blue-600',
  };

  return (
    <TouchableOpacity
      className={`flex-row items-center justify-center rounded-md px-6 py-3 ${
        variantClasses[variant]
      } ${disabled ? 'opacity-50' : ''} ${className || ''}`}
      disabled={disabled || loading}
      {...props}>
      <Text className={`text-md font-semibold ${textVariantClasses[variant]}`}>{title}</Text>
      {loading ? (
        <View className={`ml-2 ${textVariantClasses[variant]}`}>
          <ActivityIndicator className={textVariantClasses[variant]} size="small" />
        </View>
      ) : (
        <View className={`ml-2 ${textVariantClasses[variant]}`}>{children}</View>
      )}
    </TouchableOpacity>
  );
};

export default Button;
