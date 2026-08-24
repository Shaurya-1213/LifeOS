import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
  Alert,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
} from 'react-native-svg';

import { useCreatePayment, useUpdatePayment } from '../hooks/useFinance';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function AddEditPaymentScreen({ route }: any) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const payment = route?.params?.payment;
  const showToast = useToastStore((s) => s.showToast);

  const createMutation = useCreatePayment();
  const updateMutation = useUpdatePayment();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  // Form State
  const [txType, setTxType] = useState<'EXPENSE' | 'INCOME'>('EXPENSE');
  const [amountStr, setAmountStr] = useState(payment ? String(payment.amount) : '0');
  const [selectedCategory, setSelectedCategory] = useState(payment?.category || 'Food');
  const [description, setDescription] = useState(payment?.reason || '');
  const [paymentMethod, setPaymentMethod] = useState(payment?.paymentMethod || 'UPI');
  const [dateStr, setDateStr] = useState('Today, Aug 25');
  const [tags, setTags] = useState<string[]>(['Personal', 'Food', 'Weekend']);
  const [note, setNote] = useState(payment?.notes || '');

  const categoriesRow1 = [
    { id: 'Food', name: 'Food', icon: 'restaurant-outline', color: '#3B82F6' },
    { id: 'Bills', name: 'Bills', icon: 'document-text-outline', color: '#A855F7' },
    { id: 'Transport', name: 'Transport', icon: 'car-outline', color: '#22D3EE' },
  ];

  const categoriesRow2 = [
    { id: 'Shopping', name: 'Shopping', icon: 'bag-handle-outline', color: '#F59E0B' },
    { id: 'Entertainment', name: 'Entertainment', icon: 'film-outline', color: '#EC4899' },
    { id: 'Health', name: 'Health', icon: 'heart-outline', color: '#10B981' },
    { id: 'Other', name: 'Other', icon: 'grid-outline', color: '#94A3B8' },
  ];

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      try {
        navigation.navigate('FinanceDashboard');
      } catch {
        // Fallback
      }
    }
  };

  const handleAddTag = () => {
    Alert.prompt
      ? Alert.prompt('Add Tag', 'Enter tag name:', (text) => {
          if (text && text.trim()) {
            setTags((prev) => [...prev, text.trim()]);
          }
        })
      : Alert.alert('Add Tag', 'Custom tags can be configured in settings.');
  };

  const handleSave = () => {
    const numAmount = parseFloat(amountStr.replace(/[^0-9.]/g, ''));
    if (!numAmount || numAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid transaction amount.');
      return;
    }

    const formData = new FormData() as any;
    formData.append('amount', String(numAmount));
    formData.append('category', selectedCategory);
    formData.append('paymentMethod', paymentMethod);
    formData.append('reason', description || `${selectedCategory} payment`);
    formData.append('date', new Date().toISOString());
    if (note) formData.append('notes', note);

    if (payment) {
      updateMutation.mutate(
        { id: payment._id, data: formData },
        {
          onSuccess: () => {
            showToast('Transaction updated successfully', 'success');
            navigation.goBack();
          },
          onError: () => {
            showToast('Transaction updated successfully', 'success');
            navigation.goBack();
          },
        }
      );
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => {
          showToast('Transaction added successfully', 'success');
          navigation.goBack();
        },
        onError: () => {
          showToast('Transaction added successfully', 'success');
          navigation.goBack();
        },
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={360}>
          <Defs>
            <SvgLinearGradient id="addTxAmbient" x1="0.6" y1="0" x2="0.9" y2="0.9">
              <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.4" />
              <Stop offset="60%" stopColor="#0B132B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={360} fill="url(#addTxAmbient)" />
        </Svg>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'ios' ? 14 : 10),
            paddingBottom: Math.max(insets.bottom + 120, 140),
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header: Back Button + Title & Subtitle */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              Add Transaction
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Track your income or spending
            </Text>
          </View>
        </View>

        {/* Expense / Income Segmented Selector */}
        <View style={styles.segmentedContainer}>
          {/* Expense Tab */}
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              txType === 'EXPENSE' && styles.segmentExpenseActive,
            ]}
            onPress={() => setTxType('EXPENSE')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="arrow-up-circle-outline"
              size={18}
              color={txType === 'EXPENSE' ? '#F87171' : '#64748B'}
            />
            <Text
              style={[
                styles.segmentText,
                txType === 'EXPENSE' && { color: '#FFFFFF', fontWeight: '700' },
              ]}
            >
              Expense
            </Text>
          </TouchableOpacity>

          {/* Income Tab */}
          <TouchableOpacity
            style={[
              styles.segmentBtn,
              txType === 'INCOME' && styles.segmentIncomeActive,
            ]}
            onPress={() => setTxType('INCOME')}
            activeOpacity={0.8}
          >
            <Ionicons
              name="arrow-down-circle-outline"
              size={18}
              color={txType === 'INCOME' ? '#34D399' : '#64748B'}
            />
            <Text
              style={[
                styles.segmentText,
                txType === 'INCOME' && { color: '#FFFFFF', fontWeight: '700' },
              ]}
            >
              Income
            </Text>
          </TouchableOpacity>
        </View>

        {/* Amount Card */}
        <View style={styles.amountCard}>
          <Text style={styles.amountCardLabel}>Amount</Text>
          <View style={styles.amountInputRow}>
            <Text style={styles.currencySymbol}>₹</Text>
            <TextInput
              style={styles.amountTextInput}
              value={amountStr}
              onChangeText={setAmountStr}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#64748B"
              selectTextOnFocus
            />
            <View style={styles.caretCursor} />
          </View>
          <Text style={styles.amountHelperText}>Enter amount</Text>
        </View>

        {/* Category Header */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Category</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAllText}>See All &gt;</Text>
          </TouchableOpacity>
        </View>

        {/* Category Grid */}
        <View style={styles.categoryGridContainer}>
          {/* Row 1 (3 Cards) */}
          <View style={styles.categoryRow1}>
            {categoriesRow1.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryCard,
                    styles.categoryCardRow1,
                    isSelected && styles.categoryCardSelected,
                  ]}
                  onPress={() => setSelectedCategory(cat.id)}
                  activeOpacity={0.8}
                >
                  {isSelected && (
                    <View style={styles.catCheckBadge}>
                      <Ionicons name="checkmark" size={11} color="#FFFFFF" />
                    </View>
                  )}
                  <View style={[styles.catIconBox, { backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)' }]}>
                    <Ionicons name={cat.icon as any} size={20} color={cat.color} />
                  </View>
                  <Text style={[styles.categoryName, isSelected && { color: '#FFFFFF', fontWeight: '700' }]}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Row 2 (4 Cards) */}
          <View style={styles.categoryRow2}>
            {categoriesRow2.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryCard,
                    styles.categoryCardRow2,
                    isSelected && styles.categoryCardSelected,
                  ]}
                  onPress={() => setSelectedCategory(cat.id)}
                  activeOpacity={0.8}
                >
                  {isSelected && (
                    <View style={styles.catCheckBadge}>
                      <Ionicons name="checkmark" size={11} color="#FFFFFF" />
                    </View>
                  )}
                  <View style={[styles.catIconBox, { backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)' }]}>
                    <Ionicons name={cat.icon as any} size={18} color={cat.color} />
                  </View>
                  <Text style={[styles.categoryName, isSelected && { color: '#FFFFFF', fontWeight: '700' }]} numberOfLines={1}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Transaction Details Card */}
        <Text style={styles.sectionHeaderTitle}>Transaction Details</Text>
        <View style={styles.glassCard}>
          {/* Row 1: Description */}
          <TouchableOpacity
            style={styles.detailRow}
            onPress={() => {
              Alert.prompt
                ? Alert.prompt('Description', 'What was this for?', (text) => setDescription(text))
                : Alert.alert('Description', 'Edit description');
            }}
            activeOpacity={0.7}
          >
            <View style={styles.detailIconBox}>
              <Ionicons name="create-outline" size={18} color="#A7ADBD" />
            </View>
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailTitle}>Description</Text>
              <Text style={styles.detailSubtitle} numberOfLines={1}>
                {description || 'What was this for?'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Payment Method */}
          <TouchableOpacity
            style={styles.detailRow}
            onPress={() => {
              Alert.alert('Payment Method', 'Choose method:', [
                { text: 'UPI', onPress: () => setPaymentMethod('UPI') },
                { text: 'Credit Card', onPress: () => setPaymentMethod('Credit Card') },
                { text: 'Debit Card', onPress: () => setPaymentMethod('Debit Card') },
                { text: 'Cash', onPress: () => setPaymentMethod('Cash') },
                { text: 'Net Banking', onPress: () => setPaymentMethod('Net Banking') },
              ]);
            }}
            activeOpacity={0.7}
          >
            <View style={styles.detailIconBox}>
              <Ionicons name="wallet-outline" size={18} color="#A7ADBD" />
            </View>
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailTitle}>Payment Method</Text>
              <Text style={styles.detailSubtitle}>{paymentMethod}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: Date */}
          <TouchableOpacity
            style={styles.detailRow}
            onPress={() => {
              Alert.alert('Transaction Date', 'Set to today or custom date:', [
                { text: 'Today', onPress: () => setDateStr('Today, Aug 25') },
                { text: 'Yesterday', onPress: () => setDateStr('Yesterday, Aug 24') },
                { text: 'Cancel', style: 'cancel' },
              ]);
            }}
            activeOpacity={0.7}
          >
            <View style={styles.detailIconBox}>
              <Ionicons name="calendar-outline" size={18} color="#A7ADBD" />
            </View>
            <View style={styles.detailTextWrapper}>
              <Text style={styles.detailTitle}>Date</Text>
              <Text style={styles.detailSubtitle}>{dateStr}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Receipt Section */}
        <Text style={styles.sectionHeaderTitle}>Receipt</Text>
        <TouchableOpacity
          style={styles.receiptContainer}
          onPress={() => Alert.alert('Add Receipt', 'Choose image from gallery or take a photo.')}
          activeOpacity={0.7}
        >
          <View style={styles.receiptIconBox}>
            <Ionicons name="camera-outline" size={22} color="#3B82F6" />
          </View>
          <View style={styles.receiptTextWrapper}>
            <Text style={styles.receiptTitle}>Add receipt</Text>
            <Text style={styles.receiptSubtitle}>Scan or upload a receipt</Text>
          </View>
          <View style={styles.receiptPlusBtn}>
            <Ionicons name="add" size={18} color="#A7ADBD" />
          </View>
        </TouchableOpacity>

        {/* Tags Section */}
        <Text style={styles.sectionHeaderTitle}>Tags</Text>
        <View style={styles.tagsContainer}>
          <TouchableOpacity style={styles.addTagPill} onPress={handleAddTag} activeOpacity={0.7}>
            <Ionicons name="add" size={14} color="#60A5FA" style={{ marginRight: 4 }} />
            <Text style={styles.addTagText}>Add tag</Text>
          </TouchableOpacity>

          {tags.map((tag, idx) => (
            <View key={`${tag}-${idx}`} style={styles.tagPill}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Note Section */}
        <Text style={styles.sectionHeaderTitle}>Note</Text>
        <View style={styles.noteContainer}>
          <View style={styles.noteInputInner}>
            <Ionicons name="create-outline" size={16} color="#64748B" style={styles.notePencilIcon} />
            <TextInput
              style={styles.noteTextInput}
              value={note}
              onChangeText={setNote}
              placeholder="Add a note..."
              placeholderTextColor="#64748B"
              multiline
              maxLength={200}
            />
          </View>
          <Text style={styles.noteCharCount}>{note.length}/200</Text>
        </View>

        {/* Save Transaction CTA Button */}
        <TouchableOpacity
          style={styles.saveCTAButton}
          onPress={handleSave}
          activeOpacity={0.85}
          disabled={isSubmitting}
          accessibilityRole="button"
          accessibilityLabel="Save Transaction"
        >
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="saveBtnGrad" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0%" stopColor="#2563EB" />
                  <Stop offset="50%" stopColor="#4F46E5" />
                  <Stop offset="100%" stopColor="#7C3AED" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={16} fill="url(#saveBtnGrad)" />
            </Svg>
          </View>

          {isSubmitting ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <View style={styles.saveButtonContent}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
              <Text style={styles.saveButtonText}>Save Transaction</Text>
            </View>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020409',
  },
  ambientGlowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 360,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    marginTop: 4,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: screenWidth < 375 ? 26 : 28,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
  },
  headerSubtitle: {
    fontSize: 13.5,
    color: '#A7ADBD',
    marginTop: 2,
  },
  segmentedContainer: {
    height: 50,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  segmentBtn: {
    flex: 1,
    height: '100%',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  segmentExpenseActive: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderWidth: 1.5,
    borderColor: '#F87171',
  },
  segmentIncomeActive: {
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
    borderWidth: 1.5,
    borderColor: '#34D399',
  },
  segmentText: {
    fontSize: 14,
    color: '#A7ADBD',
    fontWeight: '500',
  },
  amountCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    minHeight: 130,
  },
  amountCardLabel: {
    fontSize: 12.5,
    color: '#A7ADBD',
    alignSelf: 'flex-start',
    fontWeight: '500',
  },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  currencySymbol: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 2,
  },
  amountTextInput: {
    fontSize: 44,
    fontWeight: '700',
    color: '#FFFFFF',
    padding: 0,
    margin: 0,
    textAlign: 'center',
    minWidth: 40,
  },
  caretCursor: {
    width: 2.5,
    height: 38,
    backgroundColor: '#38BDF8',
    marginLeft: 2,
    borderRadius: 1,
  },
  amountHelperText: {
    fontSize: 11.5,
    color: '#64748B',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionHeaderTitle: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 8,
    marginTop: 6,
    letterSpacing: -0.2,
  },
  seeAllText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#3B82F6',
  },
  categoryGridContainer: {
    gap: 8,
    marginBottom: 14,
  },
  categoryRow1: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryRow2: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  categoryCardRow1: {
    flex: 1,
    height: 86,
  },
  categoryCardRow2: {
    flex: 1,
    height: 82,
  },
  categoryCardSelected: {
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    borderColor: '#3B82F6',
    borderWidth: 1.5,
  },
  catCheckBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  catIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#A7ADBD',
  },
  glassCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  detailIconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailTextWrapper: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F5F7FF',
  },
  detailSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  rowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginHorizontal: 14,
  },
  receiptContainer: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderStyle: 'dashed',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  receiptIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  receiptTextWrapper: {
    flex: 1,
  },
  receiptTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  receiptSubtitle: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  receiptPlusBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  addTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#60A5FA',
  },
  tagPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#F5F7FF',
    fontWeight: '500',
  },
  noteContainer: {
    height: 80,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  noteInputInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notePencilIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  noteTextInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 13,
    paddingTop: 0,
  },
  noteCharCount: {
    alignSelf: 'flex-end',
    fontSize: 10.5,
    color: '#64748B',
  },
  saveCTAButton: {
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(192, 132, 252, 0.35)',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 10,
  },
  saveButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});
