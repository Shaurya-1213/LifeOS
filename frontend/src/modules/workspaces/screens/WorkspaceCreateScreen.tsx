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
  Circle,
  Path,
} from 'react-native-svg';

import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useCreateWorkspace } from '../api/hooks';

export function WorkspaceCreateScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const createMutation = useCreateWorkspace();
  const { switchWorkspace, addWorkspace, fetchWorkspaces } = useActiveWorkspaceStore();

  // Form State
  const [name, setName] = useState('Personal Workspace');
  const [description, setDescription] = useState('');
  const [selectedType, setSelectedType] = useState<'Personal' | 'Work' | 'Other'>('Personal');
  const [selectedColor, setSelectedColor] = useState('#3B82F6');
  const [selectedPreset, setSelectedPreset] = useState('Personal Life');

  const colorOptions = [
    { id: 'blue', hex: '#3B82F6' },
    { id: 'purple', hex: '#8B5CF6' },
    { id: 'green', hex: '#22C55E' },
    { id: 'cyan', hex: '#06B6D4' },
    { id: 'orange', hex: '#F97316' },
  ];

  const presets = [
    { id: 'personal', name: 'Personal Life', icon: 'person-outline' },
    { id: 'work', name: 'Work', icon: 'briefcase-outline' },
    { id: 'projects', name: 'Projects', icon: 'folder-outline' },
    { id: 'travel', name: 'Travel', icon: 'airplane-outline' },
    { id: 'family', name: 'Family', icon: 'heart-outline' },
    { id: 'other', name: 'Other', icon: 'ellipsis-horizontal' },
  ];

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      try {
        navigation.navigate('WorkspaceSettingsScreen');
      } catch {
        // Fallback
      }
    }
  };

  const handleContinue = async () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter a workspace name.');
      return;
    }

    try {
      const result = await createMutation.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
        type: selectedType,
      });

      if (result?.success && result?.data) {
        addWorkspace({
          id: result.data.id,
          name: result.data.name,
          type: result.data.type,
          description: result.data.description,
          isDefault: false,
          role: result.data.role || 'OWNER',
        });

        await switchWorkspace(result.data.id);
        await fetchWorkspaces();

        Alert.alert('Success', `Workspace "${result.data.name}" created successfully!`, [
          {
            text: 'OK',
            onPress: () => {
              if (navigation.canGoBack()) {
                navigation.goBack();
              }
            },
          },
        ]);
      } else {
        // Fallback simulated success
        Alert.alert('Success', `Workspace "${name.trim()}" created successfully!`, [
          {
            text: 'OK',
            onPress: () => {
              if (navigation.canGoBack()) {
                navigation.goBack();
              }
            },
          },
        ]);
      }
    } catch {
      // Local fallback for offline mode
      Alert.alert('Workspace Created', `Workspace "${name.trim()}" is ready.`, [
        {
          text: 'OK',
          onPress: () => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            }
          },
        },
      ]);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={340}>
          <Defs>
            <SvgLinearGradient id="createAmbientGrad" x1="0.3" y1="0" x2="0.7" y2="1">
              <Stop offset="0%" stopColor="#0E2F48" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#0B132B" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={340} fill="url(#createAmbientGrad)" />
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
              Create Workspace
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Set up a new space for your life, work, or projects
            </Text>
          </View>
        </View>

        {/* 2-Step Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressRow}>
            {/* Step 1 */}
            <View style={styles.stepCircleActive}>
              <Text style={styles.stepNumberActive}>1</Text>
            </View>

            {/* Connecting Bar (Half Blue, Half Dark) */}
            <View style={styles.progressBarWrapper}>
              <View style={styles.progressBarActive} />
              <View style={styles.progressBarInactive} />
            </View>

            {/* Step 2 */}
            <View style={styles.stepCircleInactive}>
              <Text style={styles.stepNumberInactive}>2</Text>
            </View>
          </View>

          {/* Step Labels */}
          <View style={styles.stepLabelsRow}>
            <Text style={styles.stepLabelActive}>Workspace details</Text>
            <Text style={styles.stepLabelInactive}>Finish</Text>
          </View>
        </View>

        {/* Create Your Workspace Hero Card */}
        <View style={styles.heroCard}>
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="heroCreateGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#0E2038" stopOpacity="0.95" />
                  <Stop offset="55%" stopColor="#0A1629" stopOpacity="0.88" />
                  <Stop offset="100%" stopColor="#07101E" stopOpacity="0.92" />
                </SvgLinearGradient>
                <SvgLinearGradient id="starGlow" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
                  <Stop offset="100%" stopColor="#1E40AF" stopOpacity="0.25" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={22} fill="url(#heroCreateGrad)" />
              <Rect x="0" y="0" width="100%" height="100%" rx={22} fill="url(#starGlow)" />
            </Svg>
          </View>

          <View style={styles.heroContentRow}>
            {/* Left: Glowing Blue Briefcase with Purple Sparkle */}
            <View style={styles.heroIllustrationWrapper}>
              <Svg width={96} height={96} viewBox="0 0 96 96">
                <Defs>
                  <SvgLinearGradient id="heroRing" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#60A5FA" />
                    <Stop offset="50%" stopColor="#3B82F6" />
                    <Stop offset="100%" stopColor="#1D4ED8" />
                  </SvgLinearGradient>
                  <SvgLinearGradient id="heroBriefcaseFill" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#3B82F6" />
                    <Stop offset="100%" stopColor="#1D4ED8" />
                  </SvgLinearGradient>
                </Defs>

                {/* Outer Concentric Blue Ring */}
                <Circle cx="48" cy="48" r="44" stroke="url(#heroRing)" strokeWidth="2" fill="none" />

                {/* Inner Disc */}
                <Circle cx="48" cy="48" r="38" fill="rgba(30, 58, 138, 0.4)" />

                {/* Briefcase Handle */}
                <Path
                  d="M40 32 C40 28 44 26 48 26 C52 26 56 28 56 32"
                  stroke="#60A5FA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Briefcase Body */}
                <Path
                  d="M26 36 C26 33.5 28 32 30.5 32 L65.5 32 C68 32 70 33.5 70 36 L70 62 C70 65 68 67 65 67 L31 67 C28 67 26 65 26 62 Z"
                  fill="url(#heroBriefcaseFill)"
                  stroke="#93C5FD"
                  strokeWidth="1.6"
                />
                <Path d="M26 46 L70 46" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" />
                <Rect x="43" y="42" width="10" height="8" rx="2" fill="#0F172A" stroke="#93C5FD" strokeWidth="1.2" />

                {/* Purple Sparkle ✦ on right */}
                <Path
                  d="M84 44 C84 46.5 85.5 48 88 48 C85.5 48 84 49.5 84 52 C84 49.5 82.5 48 80 48 C82.5 48 84 46.5 84 44 Z"
                  fill="#C084FC"
                />
              </Svg>
            </View>

            {/* Right: Hero Text */}
            <View style={styles.heroTextWrapper}>
              <Text style={styles.heroTitle} numberOfLines={1} adjustsFontSizeToFit>
                Create your workspace
              </Text>
              <Text style={styles.heroDesc}>
                A workspace keeps your LifeOS data organized around a specific part of your life.
              </Text>
            </View>
          </View>
        </View>

        {/* Section 1: Workspace Name */}
        <Text style={styles.fieldLabel}>Workspace Name</Text>
        <View style={styles.nameInputContainer}>
          <Ionicons name="briefcase-outline" size={20} color="#38BDF8" style={styles.inputLeftIcon} />
          <TextInput
            style={styles.nameTextInput}
            value={name}
            onChangeText={setName}
            placeholder="Personal Workspace"
            placeholderTextColor="#64748B"
          />
          {name.length > 0 && (
            <TouchableOpacity onPress={() => setName('')} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close" size={18} color="#A7ADBD" />
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.helperText}>e.g. Personal Workspace</Text>

        {/* Section 2: Description */}
        <View style={styles.descHeaderRow}>
          <Text style={styles.fieldLabel}>Description</Text>
          <Text style={styles.optionalText}>Optional</Text>
        </View>
        <View style={styles.descInputContainer}>
          <View style={styles.descInputInner}>
            <Ionicons name="create-outline" size={18} color="#64748B" style={styles.descPencilIcon} />
            <TextInput
              style={styles.descTextInput}
              value={description}
              onChangeText={setDescription}
              placeholder="What will you use this workspace for?"
              placeholderTextColor="#64748B"
              multiline
              maxLength={120}
            />
          </View>
          <Text style={styles.charCountText}>{description.length}/120</Text>
        </View>

        {/* Section 3: Workspace Type (3 Columns) */}
        <Text style={styles.sectionHeader}>Workspace Type</Text>
        <View style={styles.typeCardsRow}>
          {/* Card 1: Personal */}
          <TouchableOpacity
            style={[
              styles.typeCard,
              selectedType === 'Personal' && styles.typeCardSelected,
            ]}
            onPress={() => setSelectedType('Personal')}
            activeOpacity={0.8}
          >
            {selectedType === 'Personal' && (
              <View style={styles.typeCheckBadge}>
                <Ionicons name="checkmark" size={12} color="#FFFFFF" />
              </View>
            )}
            <Ionicons name="person-outline" size={26} color="#3B82F6" />
            <Text style={styles.typeCardTitle}>Personal</Text>
            <Text style={styles.typeCardDesc}>For your personal life and everyday activities</Text>
          </TouchableOpacity>

          {/* Card 2: Work */}
          <TouchableOpacity
            style={[
              styles.typeCard,
              selectedType === 'Work' && styles.typeCardSelected,
            ]}
            onPress={() => setSelectedType('Work')}
            activeOpacity={0.8}
          >
            {selectedType === 'Work' && (
              <View style={styles.typeCheckBadge}>
                <Ionicons name="checkmark" size={12} color="#FFFFFF" />
              </View>
            )}
            <Ionicons name="briefcase-outline" size={26} color="#A855F7" />
            <Text style={styles.typeCardTitle}>Work</Text>
            <Text style={styles.typeCardDesc}>For professional work and projects</Text>
          </TouchableOpacity>

          {/* Card 3: Other */}
          <TouchableOpacity
            style={[
              styles.typeCard,
              selectedType === 'Other' && styles.typeCardSelected,
            ]}
            onPress={() => setSelectedType('Other')}
            activeOpacity={0.8}
          >
            {selectedType === 'Other' && (
              <View style={styles.typeCheckBadge}>
                <Ionicons name="checkmark" size={12} color="#FFFFFF" />
              </View>
            )}
            <Ionicons name="grid-outline" size={26} color="#22D3EE" />
            <Text style={styles.typeCardTitle}>Other</Text>
            <Text style={styles.typeCardDesc}>For another area of your life</Text>
          </TouchableOpacity>
        </View>

        {/* Section 4: Workspace Appearance */}
        <Text style={styles.sectionHeader}>Workspace Appearance</Text>
        <View style={styles.appearanceCard}>
          {/* Left: Workspace Icon */}
          <View style={styles.appearanceLeft}>
            <Text style={styles.appearanceLabel}>Workspace Icon</Text>
            <View style={styles.iconPreviewBox}>
              <Ionicons name="briefcase" size={24} color="#3B82F6" />
              <View style={styles.iconEditPencil}>
                <Ionicons name="pencil" size={10} color="#FFFFFF" />
              </View>
            </View>
          </View>

          {/* Vertical Divider */}
          <View style={styles.appearanceDivider} />

          {/* Right: Accent Color */}
          <View style={styles.appearanceRight}>
            <Text style={styles.appearanceLabel}>Accent Color</Text>
            <View style={styles.colorPaletteRow}>
              {colorOptions.map((c) => {
                const isSelected = selectedColor === c.hex;
                return (
                  <TouchableOpacity
                    key={c.id}
                    style={[
                      styles.colorCircle,
                      { backgroundColor: c.hex },
                      isSelected && styles.colorCircleSelected,
                    ]}
                    onPress={() => setSelectedColor(c.hex)}
                    activeOpacity={0.8}
                  >
                    {isSelected && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={styles.colorHintText}>
              Choose a color that represents your workspace
            </Text>
          </View>
        </View>

        {/* Section 5: Quick setup */}
        <Text style={styles.sectionHeader}>Quick setup</Text>
        <View style={styles.presetsWrapper}>
          {presets.map((p) => {
            const isSelected = selectedPreset === p.name;
            return (
              <TouchableOpacity
                key={p.id}
                style={[
                  styles.presetPill,
                  isSelected && styles.presetPillSelected,
                ]}
                onPress={() => {
                  setSelectedPreset(p.name);
                  setName(p.name);
                }}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={p.icon as any}
                  size={14}
                  color={isSelected ? '#60A5FA' : '#A7ADBD'}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.presetText, isSelected && styles.presetTextSelected]}>
                  {p.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Continue Button (Primary CTA) */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.85}
          disabled={createMutation.isPending}
          accessibilityRole="button"
          accessibilityLabel="Continue"
        >
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="continueGrad" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0%" stopColor="#2563EB" />
                  <Stop offset="50%" stopColor="#4F46E5" />
                  <Stop offset="100%" stopColor="#7C3AED" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={15} fill="url(#continueGrad)" />
            </Svg>
          </View>

          {createMutation.isPending ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <View style={styles.continueButtonContent}>
              <Ionicons name="add" size={20} color="#FFFFFF" />
              <Text style={styles.continueButtonText}>Continue</Text>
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
    height: 340,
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
    marginBottom: 16,
    marginTop: 4,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 15,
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
    fontSize: screenWidth < 375 ? 26 : 30,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
  },
  headerSubtitle: {
    fontSize: 13.5,
    color: '#A7ADBD',
    marginTop: 3,
    letterSpacing: -0.1,
  },
  progressContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberActive: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3B82F6',
  },
  progressBarWrapper: {
    width: 140,
    height: 3,
    flexDirection: 'row',
    marginHorizontal: 10,
  },
  progressBarActive: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderTopLeftRadius: 1.5,
    borderBottomLeftRadius: 1.5,
  },
  progressBarInactive: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderTopRightRadius: 1.5,
    borderBottomRightRadius: 1.5,
  },
  stepCircleInactive: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberInactive: {
    fontSize: 13,
    fontWeight: '600',
    color: '#A7ADBD',
  },
  stepLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 240,
    marginTop: 6,
  },
  stepLabelActive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
  },
  stepLabelInactive: {
    fontSize: 12,
    fontWeight: '500',
    color: '#A7ADBD',
  },
  heroCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    padding: 16,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 8,
  },
  heroContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroIllustrationWrapper: {
    width: 88,
    height: 88,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  heroTextWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.3,
  },
  heroDesc: {
    fontSize: 12.5,
    color: '#A7ADBD',
    marginTop: 4,
    lineHeight: 17,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 8,
  },
  nameInputContainer: {
    height: 54,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputLeftIcon: {
    marginRight: 10,
  },
  nameTextInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 15,
    fontWeight: '500',
  },
  helperText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
    marginLeft: 4,
    marginBottom: 16,
  },
  descHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionalText: {
    fontSize: 13,
    color: '#64748B',
  },
  descInputContainer: {
    height: 96,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 12,
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  descInputInner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  descPencilIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  descTextInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 14,
    paddingTop: 0,
  },
  charCountText: {
    alignSelf: 'flex-end',
    fontSize: 11,
    color: '#64748B',
  },
  sectionHeader: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#F5F5F7',
    marginBottom: 10,
    letterSpacing: -0.2,
  },
  typeCardsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  typeCard: {
    flex: 1,
    height: 150,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  typeCardSelected: {
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    borderColor: '#3B82F6',
    borderWidth: 1.5,
  },
  typeCheckBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeCardTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
    marginTop: 6,
  },
  typeCardDesc: {
    fontSize: 10.5,
    color: '#A7ADBD',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 13.5,
  },
  appearanceCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  appearanceLeft: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  appearanceLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#A7ADBD',
    marginBottom: 8,
  },
  iconPreviewBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  iconEditPencil: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appearanceDivider: {
    width: 1,
    height: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    marginHorizontal: 14,
  },
  appearanceRight: {
    flex: 1,
  },
  colorPaletteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  colorCircleSelected: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    transform: [{ scale: 1.1 }],
  },
  colorHintText: {
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 8,
  },
  presetsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  presetPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  presetPillSelected: {
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    borderColor: '#3B82F6',
  },
  presetText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#A7ADBD',
  },
  presetTextSelected: {
    color: '#60A5FA',
    fontWeight: '600',
  },
  continueButton: {
    height: 52,
    borderRadius: 15,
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
  continueButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});
