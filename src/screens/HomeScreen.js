import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { theme } from '../theme/theme';

/**
 * HomeScreen Component
 * Main dashboard showing available features
 */
const HomeScreen = ({ navigation }) => {
  const [features] = useState([
    {
      id: '1',
      title: 'Speech to Text',
      description: 'Convert speech to text in real-time',
      icon: '🎤',
      route: 'SpeechToText',
    },
    {
      id: '2',
      title: 'Audio Upload',
      description: 'Upload audio files for transcription',
      icon: '📁',
      route: 'AudioUpload',
    },
    {
      id: '3',
      title: 'Text to Speech',
      description: 'Generate speech from text',
      icon: '🔊',
      route: 'TextToSpeech',
    },
    {
      id: '4',
      title: 'Profile',
      description: 'Manage your account settings',
      icon: '👤',
      route: 'Profile',
    },
  ]);

  /**
   * Render feature card
   */
  const renderFeatureCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate(item.route)}
      activeOpacity={0.7}
    >
      <Text style={styles.cardIcon}>{item.icon}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDescription}>{item.description}</Text>
      <Text style={styles.cardArrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome Back!</Text>
        <Text style={styles.subGreeting}>Choose a feature to continue</Text>
      </View>

      {/* Features Grid */}
      <FlatList
        data={features}
        renderItem={renderFeatureCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContainer}
        scrollEnabled={true}
      />

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Conversions</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Languages</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>45m</Text>
          <Text style={styles.statLabel}>Total Time</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.large,
    paddingVertical: theme.spacing.large,
    paddingTop: theme.spacing.xlarge,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  subGreeting: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  listContainer: {
    paddingHorizontal: theme.spacing.medium,
    paddingVertical: theme.spacing.medium,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.medium,
  },
  card: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.large,
    padding: theme.spacing.large,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'space-between',
    minHeight: 180,
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: theme.spacing.medium,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  cardDescription: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.medium,
  },
  cardArrow: {
    fontSize: 20,
    color: theme.colors.accent,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: theme.colors.card,
    marginHorizontal: theme.spacing.medium,
    marginVertical: theme.spacing.large,
    borderRadius: theme.borderRadius.medium,
    paddingVertical: theme.spacing.large,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.accent,
    marginBottom: theme.spacing.small,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
});

export default HomeScreen;
