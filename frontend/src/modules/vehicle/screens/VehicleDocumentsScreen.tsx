import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  StatusBar,
  Platform,
  Modal,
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

import { useVehicles } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Reference image for Toyota Camry matching UI-26 through UI-32
const CAMRY_IMAGE =
  'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80';

// Certificate preview placeholder image
const CERTIFICATE_PREVIEW_IMAGE =
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=300&auto=format&fit=crop&q=80';

export interface IVehicleDocument {
  id: string;
  name: string;
  provider: string;
  expiryDate?: string;
  status: 'Valid' | 'Expiring' | 'Expired' | 'Not Added';
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  badgeBg: string;
  badgeBorder: string;
  documentNumber?: string;
  fileSize?: string;
}

const INITIAL_DOCUMENTS: IVehicleDocument[] = [
  {
    id: 'doc_1',
    name: 'Insurance',
    provider: 'Toyota Insurance',
    expiryDate: 'Sep 24, 2025',
    status: 'Valid',
    icon: 'shield-checkmark',
    iconColor: '#C084FC',
    badgeBg: 'rgba(168, 85, 247, 0.15)',
    badgeBorder: 'rgba(168, 85, 247, 0.30)',
    documentNumber: 'POL-7829-2024-TY',
    fileSize: '2.4 MB PDF',
  },
  {
    id: 'doc_2',
    name: 'Pollution Certificate',
    provider: 'PUC Certificate',
    expiryDate: 'Nov 18, 2025',
    status: 'Valid',
    icon: 'leaf',
    iconColor: '#2DD4BF',
    badgeBg: 'rgba(45, 212, 191, 0.15)',
    badgeBorder: 'rgba(45, 212, 191, 0.30)',
    documentNumber: 'PUC-98214-DEL',
    fileSize: '1.1 MB PDF',
  },
  {
    id: 'doc_3',
    name: 'Registration',
    provider: 'Vehicle Registration Certificate',
    status: 'Not Added',
    icon: 'car',
    iconColor: '#38BDF8',
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    badgeBorder: 'rgba(56, 189, 248, 0.30)',
    documentNumber: 'Pending Upload',
    fileSize: 'Not available',
  },
  {
    id: 'doc_4',
    name: 'Driving / Vehicle Docs',
    provider: 'Additional vehicle paperwork',
    expiryDate: 'Dec 12, 2025',
    status: 'Valid',
    icon: 'document-text',
    iconColor: '#C084FC',
    badgeBg: 'rgba(168, 85, 247, 0.15)',
    badgeBorder: 'rgba(168, 85, 247, 0.30)',
    documentNumber: 'DOC-55410-EXT',
    fileSize: '3.8 MB PDF',
  },
];

const FILTER_CHIPS = ['All', 'Valid', 'Expiring', 'Expired', 'Missing'] as const;

export function VehicleDocumentsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { data: _backendVehicles } = useVehicles();
  const showToast = useToastStore((s) => s.showToast);

  const [documents, setDocuments] = useState<IVehicleDocument[]>(INITIAL_DOCUMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [selectedDocument, setSelectedDocument] = useState<IVehicleDocument | null>(null);

  // Modals state
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocProvider, setNewDocProvider] = useState('');
  const [newDocType, setNewDocType] = useState('Insurance');
  const [scanModalVisible, setScanModalVisible] = useState(false);
  const [reminderModalVisible, setReminderModalVisible] = useState(false);
  const [exportModalVisible, setExportModalVisible] = useState(false);
  const [renewModalVisible, setRenewModalVisible] = useState(false);

  // Filtered documents computation
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      // 1. Search Query filter
      const matchesSearch =
        searchQuery.trim() === '' ||
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.status.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Chip Filter
      if (selectedFilter === 'All') return true;
      if (selectedFilter === 'Valid') return doc.status === 'Valid';
      if (selectedFilter === 'Expiring') return doc.id === 'doc_1' || doc.status === 'Expiring';
      if (selectedFilter === 'Expired') return doc.status === 'Expired';
      if (selectedFilter === 'Missing') return doc.status === 'Not Added';

      return true;
    });
  }, [documents, searchQuery, selectedFilter]);

  const handleAddDocument = () => {
    if (!newDocName.trim()) {
      showToast('Document name is required', 'warning');
      return;
    }

    const newDoc: IVehicleDocument = {
      id: `doc_${Date.now()}`,
      name: newDocName.trim(),
      provider: newDocProvider.trim() || `${newDocName.trim()} Provider`,
      expiryDate: 'Sep 2026',
      status: 'Valid',
      icon: 'document-text',
      iconColor: '#C084FC',
      badgeBg: 'rgba(168, 85, 247, 0.15)',
      badgeBorder: 'rgba(168, 85, 247, 0.30)',
      documentNumber: `DOC-${Math.floor(1000 + Math.random() * 9000)}`,
      fileSize: '1.8 MB PDF',
    };

    setDocuments([newDoc, ...documents]);
    setNewDocName('');
    setNewDocProvider('');
    setAddModalVisible(false);
    showToast('Document uploaded successfully', 'success');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={440}>
          <Defs>
            <SvgLinearGradient id="docAmbientGlow" x1="0.80" y1="0" x2="0.95" y2="0.90">
              <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <Stop offset="40%" stopColor="#6366F1" stopOpacity="0.16" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={440} fill="url(#docAmbientGlow)" />
        </Svg>
      </View>

      {/* Scrollable Screen Content */}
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
        {/* ============================================================ */}
        {/* 1. HEADER: Back Button + Neon Purple Badge + Title + (+) Button */}
        {/* ============================================================ */}
        <View style={styles.header}>
          {/* Glass Back Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color="#F8FAFC" />
          </TouchableOpacity>

          {/* Center Title & Neon Purple Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.purpleDocBadge}>
              <Ionicons name="document-text" size={20} color="#C084FC" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Vehicle Documents</Text>
              <Text style={styles.headerSubtitle}>Your vehicle paperwork</Text>
            </View>
          </View>

          {/* Add (+) Action Button */}
          <TouchableOpacity
            style={[styles.headerSquareBtn, styles.headerAddBtn]}
            onPress={() => setAddModalVisible(true)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add document"
          >
            <Ionicons name="add" size={22} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 2. VEHICLE CONTEXT CARD (Toyota Camry)                       */}
        {/* ============================================================ */}
        <View style={styles.vehicleContextCard}>
          {/* Left: Camry Thumbnail */}
          <View style={styles.camryImageWrapper}>
            <Image
              source={{ uri: CAMRY_IMAGE }}
              style={styles.camryImage}
              resizeMode="cover"
            />
          </View>

          {/* Center: Details */}
          <View style={styles.vehicleContextCenter}>
            <Text style={styles.vehicleContextTitle}>Toyota Camry</Text>
            <Text style={styles.vehicleContextSpecs}>2024 • Petrol • Automatic</Text>
            <View style={styles.primaryPill}>
              <Text style={styles.primaryPillText}>Primary</Text>
            </View>
          </View>

          {/* Right: Badge & Count */}
          <View style={styles.vehicleContextRight}>
            <View style={styles.contextDocBadge}>
              <Ionicons name="document-text" size={18} color="#C084FC" />
            </View>
            <Text style={styles.contextDocCount}>4 Documents</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 3. DOCUMENTS OVERVIEW (4 Columns)                            */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewSectionTitle}>Documents Overview</Text>

          <View style={styles.overviewMetricsRow}>
            {/* Col 1: 4 Documents (Purple) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }]}>
                <Ionicons name="document-text" size={16} color="#C084FC" />
              </View>
              <Text style={styles.overviewMetricValue}>4</Text>
              <Text style={styles.overviewMetricLabel}>Documents</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 2: 3 Valid (Green) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)', borderColor: 'rgba(52, 211, 153, 0.35)' }]}>
                <Ionicons name="shield-checkmark" size={16} color="#34D399" />
              </View>
              <Text style={styles.overviewMetricValue}>3</Text>
              <Text style={styles.overviewMetricLabel}>Valid</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 3: 1 Expiring Soon (Orange) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
                <Ionicons name="calendar" size={16} color="#FB923C" />
              </View>
              <Text style={styles.overviewMetricValue}>1</Text>
              <Text style={styles.overviewMetricLabel}>Expiring Soon</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 4: 0 Missing (Red) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.35)' }]}>
                <Ionicons name="alert-circle" size={16} color="#EF4444" />
              </View>
              <Text style={styles.overviewMetricValue}>0</Text>
              <Text style={styles.overviewMetricLabel}>Missing</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 4. NEEDS ATTENTION CARD (Orange Semantic Warning)            */}
        {/* ============================================================ */}
        <View style={styles.needsAttentionCard}>
          {/* Top Row: Tag & Title */}
          <View style={styles.needsAttentionHeaderRow}>
            <View>
              <Text style={styles.needsAttentionTag}>Needs Attention</Text>
              <Text style={styles.needsAttentionTitle}>Insurance</Text>
              <Text style={styles.needsAttentionSubtitle}>Toyota Insurance</Text>
              <View style={styles.dueSoonPill}>
                <Text style={styles.dueSoonPillText}>Due Soon</Text>
              </View>
            </View>

            {/* Center-left Large Orange Glowing Icon */}
            <View style={styles.orangeGlowingIconCircle}>
              <Ionicons name="document-text" size={24} color="#FB923C" />
            </View>

            {/* Right Expiry Details */}
            <View style={styles.needsAttentionRight}>
              <Text style={styles.expiryMainText}>Expires in 28 days</Text>
              <Text style={styles.expiryDateText}>Sep 24, 2025</Text>
              {/* Small Orange Progress Bar */}
              <View style={styles.orangeProgressBarTrack}>
                <View style={styles.orangeProgressBarFill} />
              </View>
              {/* Action Link */}
              <TouchableOpacity
                onPress={() => setRenewModalVisible(true)}
                activeOpacity={0.7}
                style={styles.renewActionBtn}
              >
                <Text style={styles.renewActionText}>Renew Document →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 5. SEARCH + FILTER ROW                                       */}
        {/* ============================================================ */}
        <View style={styles.searchFilterRow}>
          {/* Search Input */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={16} color="#64748B" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search documents..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons name="close-circle" size={16} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filter Button with Badge */}
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => {
              setSelectedFilter(selectedFilter === 'All' ? 'Expiring' : 'All');
              showToast('Toggled filter view', 'info');
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="funnel-outline" size={15} color="#F8FAFC" />
            <Text style={styles.filterBtnText}>Filters</Text>
            <View style={styles.filterBadgeCircle}>
              <Text style={styles.filterBadgeText}>1</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 6. FILTER CHIPS ROW                                          */}
        {/* ============================================================ */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterChipsScroll}
          contentContainerStyle={styles.filterChipsContent}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = selectedFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[
                  styles.filterChip,
                  isActive ? styles.filterChipActive : styles.filterChipInactive,
                ]}
                onPress={() => setSelectedFilter(chip)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive ? styles.filterChipTextActive : styles.filterChipTextInactive,
                  ]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* 7. MY DOCUMENTS SECTION HEADER                               */}
        {/* ============================================================ */}
        <View style={styles.myDocumentsSectionHeader}>
          <Text style={styles.myDocumentsTitle}>My Documents</Text>
          <Text style={styles.myDocumentsCount}>{filteredDocuments.length} documents</Text>
        </View>

        {/* ============================================================ */}
        {/* 8. MY DOCUMENTS CONTINUOUS GLASS CARD                        */}
        {/* ============================================================ */}
        <View style={styles.documentsContinuousCard}>
          {filteredDocuments.map((doc, index) => {
            const isLast = index === filteredDocuments.length - 1;
            const isNotAdded = doc.status === 'Not Added';

            return (
              <React.Fragment key={doc.id}>
                <TouchableOpacity
                  style={styles.documentRow}
                  onPress={() => setSelectedDocument(doc)}
                  activeOpacity={0.7}
                >
                  {/* Left: Circular Neon Icon Badge */}
                  <View style={[styles.docIconBadge, { backgroundColor: doc.badgeBg, borderColor: doc.badgeBorder }]}>
                    <Ionicons name={doc.icon} size={18} color={doc.iconColor} />
                  </View>

                  {/* Center: Title + Subtitle + Date / Status */}
                  <View style={styles.docCenterCol}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docProvider}>{doc.provider}</Text>
                    {isNotAdded ? (
                      <Text style={styles.docStatusOrange}>Not added</Text>
                    ) : (
                      <Text style={styles.docExpiryLine}>
                        Valid until <Text style={styles.docExpiryGreen}>{doc.expiryDate}</Text>
                      </Text>
                    )}
                  </View>

                  {/* Right: Status Pill + Chevron */}
                  <View style={styles.docRightGroup}>
                    <View
                      style={[
                        styles.statusPill,
                        isNotAdded ? styles.statusPillOrange : styles.statusPillGreen,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusPillText,
                          isNotAdded ? styles.statusTextOrange : styles.statusTextGreen,
                        ]}
                      >
                        {doc.status}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="#64748B" />
                  </View>
                </TouchableOpacity>

                {!isLast && <View style={styles.docDivider} />}
              </React.Fragment>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* 9. RECENT DOCUMENT CARD (Certificate Preview)                */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.recentDocCard}
          onPress={() => setSelectedDocument(documents[0])}
          activeOpacity={0.8}
        >
          {/* Certificate Thumbnail */}
          <View style={styles.certificateThumbWrapper}>
            <Image
              source={{ uri: CERTIFICATE_PREVIEW_IMAGE }}
              style={styles.certificateThumb}
              resizeMode="cover"
            />
            <View style={styles.certCheckBadge}>
              <Ionicons name="checkmark-circle" size={12} color="#34D399" />
            </View>
          </View>

          {/* Center Details */}
          <View style={styles.recentDocCenter}>
            <Text style={styles.recentDocTitle}>Insurance Certificate</Text>
            <Text style={styles.recentDocSubtitle}>Toyota Insurance</Text>
            <Text style={styles.recentDocValidity}>Valid until Sep 24, 2025</Text>
          </View>

          {/* Right Circular Blue Arrow Button */}
          <View style={styles.recentDocArrowBtn}>
            <Ionicons name="chevron-forward" size={18} color="#38BDF8" />
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* 10. DOCUMENT STATISTICS (2 Equal Cards)                      */}
        {/* ============================================================ */}
        <View style={styles.statsRow}>
          {/* Card 1: Documents Stored */}
          <View style={styles.statCard}>
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }]}>
              <Ionicons name="shield-checkmark" size={18} color="#C084FC" />
            </View>
            <Text style={styles.statLabel}>Documents Stored</Text>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statSublabel}>Vehicle records</Text>
          </View>

          {/* Card 2: Expiring Soon */}
          <View style={styles.statCard}>
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
              <Ionicons name="calendar" size={18} color="#FB923C" />
            </View>
            <Text style={styles.statLabel}>Expiring Soon</Text>
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statSublabel}>Needs attention</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 11. QUICK ACTIONS (4 Equal Cards)                            */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsHeading}>Quick Actions</Text>

          <View style={styles.quickActionsRow}>
            {/* 1. + Add Document (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setAddModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="document-text" size={18} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>+ Add Document</Text>
            </TouchableOpacity>

            {/* 2. Scan Document (Cyan) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setScanModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="scan-outline" size={18} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Scan Document</Text>
            </TouchableOpacity>

            {/* 3. Set Reminder (Orange) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setReminderModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={18} color="#FB923C" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Set Reminder</Text>
            </TouchableOpacity>

            {/* 4. Export Docs (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setExportModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="share-outline" size={18} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Export Docs</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* =====================================================================
          INTERACTIVE MODALS & DETAIL BOTTOM SHEETS
      ====================================================================== */}

      {/* 1. Document Detail Modal */}
      <Modal
        visible={!!selectedDocument}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedDocument(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSelectedDocument(null)}
        >
          <View style={styles.modalCard}>
            {selectedDocument && (
              <>
                <View style={styles.modalHandle} />
                <View style={styles.modalHeaderRow}>
                  <View style={[styles.docIconBadge, { backgroundColor: selectedDocument.badgeBg, borderColor: selectedDocument.badgeBorder }]}>
                    <Ionicons name={selectedDocument.icon} size={20} color={selectedDocument.iconColor} />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.modalDocTitle}>{selectedDocument.name}</Text>
                    <Text style={styles.modalDocSubtitle}>{selectedDocument.provider}</Text>
                  </View>
                  <View style={[styles.statusPill, selectedDocument.status === 'Not Added' ? styles.statusPillOrange : styles.statusPillGreen]}>
                    <Text style={[styles.statusPillText, selectedDocument.status === 'Not Added' ? styles.statusTextOrange : styles.statusTextGreen]}>
                      {selectedDocument.status}
                    </Text>
                  </View>
                </View>

                {/* Details Breakdown */}
                <View style={styles.modalDetailsBox}>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Document No</Text>
                    <Text style={styles.modalDetailVal}>{selectedDocument.documentNumber || 'N/A'}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Expiry Date</Text>
                    <Text style={[styles.modalDetailVal, { color: '#34D399' }]}>{selectedDocument.expiryDate || 'Not set'}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>File Attachment</Text>
                    <Text style={styles.modalDetailVal}>{selectedDocument.fileSize || 'PDF Document'}</Text>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.modalActionButtonsRow}>
                  <TouchableOpacity
                    style={styles.modalPrimaryBtn}
                    onPress={() => {
                      const isIns = selectedDocument.name === 'Insurance';
                      setSelectedDocument(null);
                      if (isIns) {
                        navigation.navigate('VehicleInsurance');
                      } else {
                        showToast(`Viewing ${selectedDocument.name}`, 'info');
                      }
                    }}
                  >
                    <Ionicons name={selectedDocument.name === 'Insurance' ? "shield-checkmark-outline" : "eye-outline"} size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                    <Text style={styles.modalPrimaryBtnText}>
                      {selectedDocument.name === 'Insurance' ? 'View Policy & Claims' : 'View Document'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalSecondaryBtn}
                    onPress={() => {
                      setSelectedDocument(null);
                      showToast(`${selectedDocument.name} downloaded`, 'success');
                    }}
                  >
                    <Ionicons name="download-outline" size={18} color="#38BDF8" />
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 2. Add Document Modal */}
      <Modal
        visible={addModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setAddModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Add Vehicle Document</Text>

            {/* Document Type Selector */}
            <Text style={styles.inputLabel}>Document Type</Text>
            <View style={styles.docTypeRow}>
              {['Insurance', 'Registration', 'Pollution', 'Other'].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.typeChip,
                    newDocType === type && styles.typeChipActive,
                  ]}
                  onPress={() => {
                    setNewDocType(type);
                    if (!newDocName) setNewDocName(type);
                  }}
                >
                  <Text style={[styles.typeChipText, newDocType === type && styles.typeChipTextActive]}>
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Document Name</Text>
            <TextInput
              style={styles.modalInput}
              value={newDocName}
              onChangeText={setNewDocName}
              placeholder="e.g. Comprehensive Insurance"
              placeholderTextColor="#64748B"
            />

            <Text style={styles.inputLabel}>Provider / Issuer</Text>
            <TextInput
              style={styles.modalInput}
              value={newDocProvider}
              onChangeText={setNewDocProvider}
              placeholder="e.g. Toyota Financial Services"
              placeholderTextColor="#64748B"
            />

            <TouchableOpacity style={styles.saveModalBtn} onPress={handleAddDocument}>
              <Text style={styles.saveModalBtnText}>Save Document</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 3. Scan Modal */}
      <Modal
        visible={scanModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setScanModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setScanModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Scan Vehicle Document</Text>
            <Text style={styles.modalSubText}>
              Point camera at document to automatically extract registration details and expiry dates.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setScanModalVisible(false);
                showToast('Document scanned and parsed', 'success');
              }}
            >
              <Ionicons name="camera" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.saveModalBtnText}>Open Camera Scanner</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 4. Set Reminder Modal */}
      <Modal
        visible={reminderModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setReminderModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setReminderModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Set Expiry Reminder</Text>
            <Text style={styles.modalSubText}>
              Receive proactive push notifications 30 days and 7 days prior to document renewal.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setReminderModalVisible(false);
                showToast('Reminder scheduled for Insurance expiry', 'success');
              }}
            >
              <Text style={styles.saveModalBtnText}>Confirm Reminder</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 5. Export Modal */}
      <Modal
        visible={exportModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setExportModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setExportModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Export Vehicle Documents</Text>
            <Text style={styles.modalSubText}>
              Generate a combined secure ZIP archive or PDF packet of all verified documents for Toyota Camry.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setExportModalVisible(false);
                showToast('Document packet generated & shared', 'success');
              }}
            >
              <Ionicons name="share" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.saveModalBtnText}>Share Document Packet</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 6. Renew Document Modal */}
      <Modal
        visible={renewModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setRenewModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setRenewModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Renew Toyota Insurance</Text>
            <Text style={styles.modalSubText}>
              Current policy expires on Sep 24, 2025 (in 28 days). Connect to provider or upload updated renewal certificate.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setRenewModalVisible(false);
                showToast('Renewal portal opened (simulated)', 'success');
              }}
            >
              <Text style={styles.saveModalBtnText}>Proceed with Renewal</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020409',
  },
  ambientGlowContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: 440,
    zIndex: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerSquareBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAddBtn: {
    borderColor: 'rgba(56, 189, 248, 0.35)',
  },
  headerCenterRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  purpleDocBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(168, 85, 247, 0.18)',
    borderWidth: 1.5,
    borderColor: '#C084FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTextWrapper: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },
  vehicleContextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
  },
  camryImageWrapper: {
    width: 100,
    height: 56,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#070D18',
    marginRight: 12,
  },
  camryImage: {
    width: '100%',
    height: '100%',
  },
  vehicleContextCenter: {
    flex: 1,
  },
  vehicleContextTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  vehicleContextSpecs: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  primaryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.40)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  primaryPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
  },
  vehicleContextRight: {
    alignItems: 'center',
    marginLeft: 8,
  },
  contextDocBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  contextDocCount: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '500',
  },
  overviewCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  overviewSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  overviewMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewMetricCol: {
    flex: 1,
    alignItems: 'center',
  },
  overviewIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  overviewMetricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  overviewMetricLabel: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
    textAlign: 'center',
  },
  overviewDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  needsAttentionCard: {
    backgroundColor: 'rgba(20, 14, 14, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.35)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  needsAttentionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  needsAttentionTag: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FB923C',
  },
  needsAttentionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 2,
  },
  needsAttentionSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  dueSoonPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(249, 115, 22, 0.20)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  dueSoonPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FB923C',
  },
  orangeGlowingIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  needsAttentionRight: {
    alignItems: 'flex-end',
  },
  expiryMainText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  expiryDateText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  orangeProgressBarTrack: {
    width: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#334155',
    marginTop: 6,
    overflow: 'hidden',
  },
  orangeProgressBarFill: {
    width: '65%',
    height: '100%',
    backgroundColor: '#FB923C',
  },
  renewActionBtn: {
    marginTop: 6,
  },
  renewActionText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FB923C',
  },
  searchFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  searchContainer: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#F8FAFC',
    padding: 0,
  },
  filterBtn: {
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 6,
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#F8FAFC',
  },
  filterBadgeCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#0284C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  filterChipsScroll: {
    marginBottom: 14,
  },
  filterChipsContent: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterChipActive: {
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  filterChipInactive: {
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterChipText: {
    fontSize: 12,
  },
  filterChipTextActive: {
    fontWeight: '600',
    color: '#38BDF8',
  },
  filterChipTextInactive: {
    fontWeight: '500',
    color: '#94A3B8',
  },
  myDocumentsSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  myDocumentsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  myDocumentsCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  documentsContinuousCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    marginBottom: 14,
  },
  documentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  docIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  docCenterCol: {
    flex: 1,
  },
  docName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  docProvider: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  docExpiryLine: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  docExpiryGreen: {
    color: '#34D399',
    fontWeight: '600',
  },
  docStatusOrange: {
    fontSize: 11,
    color: '#FB923C',
    fontWeight: '600',
    marginTop: 2,
  },
  docRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusPillGreen: {
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
  },
  statusPillOrange: {
    backgroundColor: 'rgba(251, 146, 60, 0.12)',
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusTextGreen: {
    color: '#34D399',
  },
  statusTextOrange: {
    color: '#FB923C',
  },
  docDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginHorizontal: 14,
  },
  recentDocCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  certificateThumbWrapper: {
    width: 54,
    height: 38,
    borderRadius: 6,
    overflow: 'hidden',
    position: 'relative',
    marginRight: 12,
    backgroundColor: '#070D18',
  },
  certificateThumb: {
    width: '100%',
    height: '100%',
  },
  certCheckBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: '#020409',
    borderRadius: 6,
  },
  recentDocCenter: {
    flex: 1,
  },
  recentDocTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  recentDocSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
  },
  recentDocValidity: {
    fontSize: 11,
    color: '#34D399',
    fontWeight: '500',
    marginTop: 1,
  },
  recentDocArrowBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: '#0284C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 14,
  },
  statIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#94A3B8',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 2,
  },
  statSublabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 10,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#0B1320',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 20,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.20)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalDocTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  modalDocSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalDetailsBox: {
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  modalDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalDetailLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalDetailVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  modalActionButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalPrimaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalPrimaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  modalSecondaryBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  modalSubText: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 16,
    lineHeight: 18,
  },
  inputLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 10,
    marginBottom: 4,
  },
  docTypeRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 6,
  },
  typeChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  typeChipActive: {
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderColor: '#C084FC',
  },
  typeChipText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  typeChipTextActive: {
    color: '#C084FC',
    fontWeight: '600',
  },
  modalInput: {
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#F8FAFC',
  },
  saveModalBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  saveModalBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
