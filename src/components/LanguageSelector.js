import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  ScrollView,
} from 'react-native';
import { theme } from '../theme/theme';

/**
 * LanguageSelector Component
 * Reusable component for selecting languages
 */
export const LanguageSelector = ({
  languages,
  selectedLanguage,
  onSelectLanguage,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Language:</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.languageButton,
              selectedLanguage === lang.code && styles.selectedButton,
            ]}
            onPress={() => onSelectLanguage(lang.code)}
            activeOpacity={0.7}
          >
            <Text style={styles.languageFlag}>{lang.flag}</Text>
            <Text
              style={[
                styles.languageName,
                selectedLanguage === lang.code && styles.selectedText,
              ]}
            >
              {lang.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.xlarge,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.small,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.large,
    paddingHorizontal: theme.spacing.large,
    paddingVertical: theme.spacing.medium,
    marginHorizontal: theme.spacing.small,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  selectedButton: {
    borderColor: theme.colors.accent,
    backgroundColor: 'rgba(138, 43, 226, 0.2)',
  },
  languageFlag: {
    fontSize: 24,
    marginRight: theme.spacing.small,
  },
  languageName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  selectedText: {
    color: theme.colors.accent,
  },
});
