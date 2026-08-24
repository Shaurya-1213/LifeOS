import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  Platform,
  Alert,
  Dimensions,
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
  Line,
} from 'react-native-svg';

import { usePersonalizationStore } from '../state/PersonalizationStore';

export function PersonalizationDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Preferences State
  const { isPersonalizationEnabled, setPersonalizationEnabled } = usePersonalizationStore();
  const [themeMode, setThemeMode] = useState<'Dark' | 'Light' | 'System'>('Dark');
  const [interfaceStyle, setInterfaceStyle] = useState<'Glassmorphic' | 'Flat' | 'Minimal'>('Glassmorphic');
  const [textSize, setTextSize] = useState<'Default' | 'Compact' | 'Large'>('Default');

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [remindersStatus, setRemindersStatus] = useState('On');
  const [aiSuggestionsEnabled, setAiSuggestionsEnabled] = useState(true);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      try {
        navigation.navigate('SettingsScreen');
      } catch {
        // Fallback
      }
    }
  };

  const handleThemeSelect = () => {
    Alert.alert('Theme', 'Choose how LifeOS looks', [
      { text: 'Dark (Default)', onPress: () => setThemeMode('Dark') },
      { text: 'Light', onPress: () => setThemeMode('Light') },
      { text: 'System', onPress: () => setThemeMode('System') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleInterfaceStyleSelect = () => {
    Alert.alert('Interface Style', 'Select appearance style', [
      { text: 'Glassmorphic (Recommended)', onPress: () => setInterfaceStyle('Glassmorphic') },
      { text: 'Flat Matrix', onPress: () => setInterfaceStyle('Flat') },
      { text: 'Minimal', onPress: () => setInterfaceStyle('Minimal') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleTextSizeSelect = () => {
    Alert.alert('Text Size', 'Adjust readability across LifeOS', [
      { text: 'Compact', onPress: () => setTextSize('Compact') },
      { text: 'Default', onPress: () => setTextSize('Default') },
      { text: 'Large', onPress: () => setTextSize('Large') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleRemindersSelect = () => {
    Alert.alert('Reminders', 'Configure reminder preferences', [
      { text: 'On', onPress: () => setRemindersStatus('On') },
      { text: 'Off', onPress: () => setRemindersStatus('Off') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleRowNav = (title: string, desc: string) => {
    Alert.alert(title, `${desc} settings configured.`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={340}>
          <Defs>
            <SvgLinearGradient id="prefAmbientGrad" x1="0.3" y1="0" x2="0.7" y2="1">
              <Stop offset="0%" stopColor="#1E1B4B" stopOpacity="0.5" />
              <Stop offset="50%" stopColor="#0B132B" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={340} fill="url(#prefAmbientGrad)" />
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
      >
        {/* Header: Back Button + Preferences Title & Subtitle */}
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
              Preferences
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Customize how LifeOS works for you
            </Text>
          </View>
        </View>

        {/* Personalization Hero Card */}
        <View style={styles.heroCard}>
          {/* Card Glass Ambient Fill */}
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="heroCardGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#131B32" stopOpacity="0.95" />
                  <Stop offset="55%" stopColor="#0E162B" stopOpacity="0.88" />
                  <Stop offset="100%" stopColor="#091020" stopOpacity="0.92" />
                </SvgLinearGradient>
                <SvgLinearGradient id="heroAtmosphericGlow" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#6366F1" stopOpacity="0.1" />
                  <Stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.25" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={25} fill="url(#heroCardGrad)" />
              <Rect x="0" y="0" width="100%" height="100%" rx={25} fill="url(#heroAtmosphericGlow)" />
            </Svg>
          </View>

          <View style={styles.heroContentRow}>
            {/* Left: Glowing Purple Sliders Illustration */}
            <View style={styles.slidersWrapper}>
              <Svg width={96} height={96} viewBox="0 0 96 96">
                <Defs>
                  <SvgLinearGradient id="slidersRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#A855F7" />
                    <Stop offset="50%" stopColor="#8B5CF6" />
                    <Stop offset="100%" stopColor="#6366F1" />
                  </SvgLinearGradient>
                  <SvgLinearGradient id="slidersInnerDisc" x1="0.5" y1="0" x2="0.5" y2="1">
                    <Stop offset="0%" stopColor="#312E81" stopOpacity="0.4" />
                    <Stop offset="100%" stopColor="#0F172A" stopOpacity="0.15" />
                  </SvgLinearGradient>
                </Defs>

                {/* Outer Concentric Glowing Purple Ring */}
                <Circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="url(#slidersRingGrad)"
                  strokeWidth="1.8"
                  fill="none"
                />

                {/* Particle Accent Sparkles */}
                <Circle cx="82" cy="24" r="1.5" fill="#C084FC" opacity="0.8" />
                <Circle cx="16" cy="74" r="1.2" fill="#818CF8" opacity="0.7" />
                <Circle cx="86" cy="68" r="1.2" fill="#A855F7" opacity="0.6" />

                {/* Inner Disc */}
                <Circle cx="48" cy="48" r="38" fill="url(#slidersInnerDisc)" />

                {/* Slider Track 1 (Top) */}
                <Line x1="30" y1="36" x2="66" y2="36" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="2.2" strokeLinecap="round" />
                <Circle cx="54" cy="36" r="4.2" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1.2" />

                {/* Slider Track 2 (Middle) */}
                <Line x1="30" y1="48" x2="66" y2="48" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="2.2" strokeLinecap="round" />
                <Circle cx="42" cy="48" r="4.2" fill="#818CF8" stroke="#FFFFFF" strokeWidth="1.2" />

                {/* Slider Track 3 (Bottom) */}
                <Line x1="30" y1="60" x2="66" y2="60" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="2.2" strokeLinecap="round" />
                <Circle cx="58" cy="60" r="4.2" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="1.2" />
              </Svg>
            </View>

            {/* Right: Hero Text & Status Pill */}
            <View style={styles.heroTextWrapper}>
              <Text style={styles.heroTitle} numberOfLines={1} adjustsFontSizeToFit>
                Your LifeOS, your way
              </Text>
              <Text style={styles.heroSubtitle}>
                Personalize your dashboard, recommendations and daily experience.
              </Text>

              {/* Personalized Pill */}
              <View style={styles.personalizedPill}>
                <View style={styles.personalizedDot} />
                <Text style={styles.personalizedPillText}>Personalized</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Section 1: Appearance */}
        <Text style={styles.sectionHeader}>Appearance</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Theme */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleThemeSelect}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="moon-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Theme</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Choose how LifeOS looks
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.valueText}>{themeMode}</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Interface Style */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleInterfaceStyleSelect}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="sparkles-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Interface Style</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Glass, glow and visual effects
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.valueText}>{interfaceStyle}</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: Text Size */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleTextSizeSelect}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Text style={styles.aaIconText}>Aa</Text>
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Text Size</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Adjust readability across LifeOS
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.valueText}>{textSize}</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 2: Notifications */}
        <Text style={styles.sectionHeader}>Notifications</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Notifications */}
          <View style={styles.cardRow}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="notifications-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Notifications</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Alerts and important updates
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#1E293B', true: '#4F46E5' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#1E293B"
              />
            </View>
          </View>

          <View style={styles.rowDivider} />

          {/* Row 2: Reminders */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleRemindersSelect}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="time-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Reminders</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Tasks, events and personal reminders
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.valueText}>{remindersStatus}</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: AI Suggestions */}
          <View style={styles.cardRow}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="sparkles-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>AI Suggestions</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Personalized recommendations from LifeOS
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Switch
                value={aiSuggestionsEnabled}
                onValueChange={setAiSuggestionsEnabled}
                trackColor={{ false: '#1E293B', true: '#8B5CF6' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#1E293B"
              />
            </View>
          </View>
        </View>

        {/* Section 3: Personalization */}
        <Text style={styles.sectionHeader}>Personalization</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Recommendations */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowNav('Recommendations', 'AI recommendation engine')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="hardware-chip-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Recommendations</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Control how LifeOS suggests things for you
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Daily Brief */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowNav('Daily Brief', 'Morning daily brief')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Daily Brief</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Customize your morning overview
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: Focus Preferences */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowNav('Focus Preferences', 'Focus and priority mode')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="disc-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Focus Preferences</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Choose how LifeOS prioritizes your day
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 4: LifeOS AI */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowNav('LifeOS AI', 'Assistant response style')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="sparkles-outline" size={20} color="#38BDF8" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>LifeOS AI</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Assistant behavior and response style
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Section 4: Dashboard */}
        <Text style={styles.sectionHeader}>Dashboard</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Dashboard Layout */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowNav('Dashboard Layout', 'Home screen layout')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="grid-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Dashboard Layout</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Choose what appears on your Home screen
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Visible Widgets */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowNav('Visible Widgets', 'Widget visibility')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="eye-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Visible Widgets</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Show or hide widgets on your dashboard
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>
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
    marginBottom: 18,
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
    fontSize: screenWidth < 375 ? 28 : 32,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#A8AFBF',
    marginTop: 3,
    letterSpacing: -0.1,
  },
  heroCard: {
    borderRadius: 25,
    backgroundColor: 'rgba(9, 16, 32, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    padding: 18,
    overflow: 'hidden',
    marginBottom: 10,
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
  slidersWrapper: {
    width: 96,
    height: 96,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  heroTextWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#B7BFCE',
    marginTop: 4,
    lineHeight: 18,
  },
  personalizedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.25)',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    marginTop: 10,
    alignSelf: 'flex-start',
    gap: 5,
  },
  personalizedDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  personalizedPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#34D399',
  },
  sectionHeader: {
    fontSize: 17,
    fontWeight: '600',
    color: '#F5F5F7',
    marginTop: 20,
    marginBottom: 10,
    letterSpacing: -0.2,
  },
  glassCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(15, 20, 32, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 70,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  aaIconText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#38BDF8',
  },
  rowContent: {
    flex: 1,
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
    letterSpacing: -0.1,
  },
  rowSubtitle: {
    fontSize: 12.5,
    color: '#94A3B8',
    marginTop: 2.5,
  },
  rowActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowChevron: {
    marginLeft: 4,
  },
  valueText: {
    fontSize: 14,
    color: '#AEB5C4',
    fontWeight: '500',
  },
  rowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    marginHorizontal: 16,
  },
});
