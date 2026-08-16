import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppTheme } from '../../../theme/ThemeProvider';

interface TransactionFormProps {
  schema: z.ZodObject<any, any>;
  onSubmit: (data: any) => void;
  defaultValues?: any;
  submitLabel?: string;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ schema, onSubmit, defaultValues, submitLabel = "Save" }) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <View style={styles.container}>
      {Object.keys(schema.shape).map(key => {
        const fieldSchema = schema.shape[key];
        const isNumber = fieldSchema instanceof z.ZodNumber || (fieldSchema instanceof z.ZodOptional && fieldSchema.unwrap() instanceof z.ZodNumber);
        
        return (
          <View key={key} style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.secondary }]}>
              {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1').trim()}
            </Text>
            <Controller
              control={control}
              name={key}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.card }]}
                  onChangeText={val => {
                    if (isNumber) {
                      const num = parseFloat(val);
                      onChange(isNaN(num) ? '' : num);
                    } else {
                      onChange(val);
                    }
                  }}
                  value={value !== undefined && value !== null ? value.toString() : ''}
                  keyboardType={isNumber ? 'numeric' : 'default'}
                  placeholderTextColor={colors.secondary}
                />
              )}
            />
            {errors[key] && <Text style={{ color: colors.danger, fontSize: 12, marginTop: 4 }}>{errors[key]?.message as string}</Text>}
          </View>
        );
      })}

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: colors.primary, opacity: isSubmitting ? 0.7 : 1 }]} 
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      >
        <Text style={styles.buttonText}>{isSubmitting ? 'Saving...' : submitLabel}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 16 },
  inputGroup: {},
  label: { marginBottom: 8, fontSize: 14, fontWeight: '500' },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, fontSize: 16 },
  button: { padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});
