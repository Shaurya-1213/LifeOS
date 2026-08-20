import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { useQuickCaptureStore, CaptureType } from './QuickCaptureStore';

const CAPTURE_OPTIONS: Array<{ type: CaptureType; label: string; icon: string }> = [
  { type: 'TASK', label: 'Task', icon: 'check-circle' },
  { type: 'EXPENSE', label: 'Expense', icon: 'dollar-sign' },
  { type: 'MEMORY', label: 'Memory', icon: 'bookmark' },
  { type: 'ACTIVITY', label: 'Activity', icon: 'zap' },
];

export const QuickCaptureModal: React.FC = () => {
  const { isOpen, activeType, isSubmitting, error, close, setType, submit } = useQuickCaptureStore();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSave = async () => {
    if (!title.trim()) return;
    const success = await submit({
      type: activeType,
      title: title.trim(),
      amount: activeType === 'EXPENSE' ? parseFloat(amount) || 0 : undefined,
      category: category.trim() || undefined,
      notes: notes.trim() || undefined,
    });
    if (success) {
      setTitle('');
      setAmount('');
      setCategory('');
      setNotes('');
    }
  };

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.sheetContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>⚡ Quick Capture</Text>
            <TouchableOpacity
              onPress={close}
              style={styles.closeButton}
              accessibilityLabel="Close Quick Capture"
              accessibilityRole="button"
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Type Selector Chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
            {CAPTURE_OPTIONS.map((opt) => {
              const isSelected = activeType === opt.type;
              return (
                <TouchableOpacity
                  key={opt.type}
                  onPress={() => setType(opt.type)}
                  style={[styles.chip, isSelected && styles.chipSelected]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Title Input */}
          <TextInput
            style={styles.input}
            placeholder={
              activeType === 'EXPENSE'
                ? 'Expense description (e.g. Lunch)'
                : activeType === 'MEMORY'
                ? 'Memory title or reflection'
                : 'Task description...'
            }
            placeholderTextColor="#9CA3AF"
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          {/* Amount input for Expense */}
          {activeType === 'EXPENSE' && (
            <TextInput
              style={styles.input}
              placeholder="Amount (e.g. 15.50)"
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
          )}

          {/* Category Input */}
          <TextInput
            style={styles.input}
            placeholder="Category (e.g. Work, Health, Personal)"
            placeholderTextColor="#9CA3AF"
            value={category}
            onChangeText={setCategory}
          />

          {/* Notes Input */}
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Additional notes (optional)..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={2}
            value={notes}
            onChangeText={setNotes}
          />

          {/* Error Message */}
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={close}
              style={[styles.btn, styles.btnCancel]}
              accessibilityRole="button"
            >
              <Text style={styles.btnCancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSave}
              disabled={isSubmitting || !title.trim()}
              style={[
                styles.btn,
                styles.btnSave,
                (!title.trim() || isSubmitting) && styles.btnDisabled,
              ]}
              accessibilityRole="button"
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.btnSaveText}>Save Capture</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  sheetContainer: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  closeButton: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 18,
    color: '#94A3B8',
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#0F172A',
    borderRadius: 22,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipSelected: {
    backgroundColor: '#3B82F6',
    borderColor: '#60A5FA',
  },
  chipText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  input: {
    minHeight: 44,
    backgroundColor: '#0F172A',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#F8FAFC',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12,
  },
  textArea: {
    minHeight: 64,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    gap: 12,
  },
  btn: {
    minHeight: 44,
    minWidth: 90,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnCancel: {
    backgroundColor: '#334155',
  },
  btnCancelText: {
    color: '#E2E8F0',
    fontSize: 14,
    fontWeight: '600',
  },
  btnSave: {
    backgroundColor: '#3B82F6',
  },
  btnSaveText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  btnDisabled: {
    opacity: 0.5,
  },
});
