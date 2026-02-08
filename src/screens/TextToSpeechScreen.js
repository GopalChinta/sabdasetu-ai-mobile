import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Audio } from 'expo-av';
import { theme } from '../theme/theme';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { LanguageSelector } from '../components/LanguageSelector';
import { AudioPlayer } from '../components/AudioPlayer';
import { ttsService } from '../services/ttsService';

/**
 * TextToSpeechScreen Component
 * Convert text to speech in multiple languages
 */
const TextToSpeechScreen = () => {
  const [inputText, setInputText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [generatedAudioUri, setGeneratedAudioUri] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [sound, setSound] = useState(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  ];

  /**
   * Handle text-to-speech generation
   */
  const handleGenerateSpeech = async () => {
    if (!inputText.trim()) {
      Alert.alert('Error', 'Please enter some text');
      return;
    }

    setGenerating(true);
    try {
      const response = await ttsService.generateSpeech({
        text: inputText,
        language: selectedLanguage,
      });

      if (response.audioUri) {
        setGeneratedAudioUri(response.audioUri);
        Alert.alert('Success', 'Speech generated successfully');
      }
    } catch (error) {
      Alert.alert('Generation Error', error.message || 'Failed to generate speech');
    } finally {
      setGenerating(false);
    }
  };

  /**
   * Handle play audio
   */
  const handlePlayAudio = async () => {
    try {
      if (isPlaying && sound) {
        await sound.stopAsync();
        setIsPlaying(false);
      } else {
        if (sound) {
          await sound.unloadAsync();
        }

        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: generatedAudioUri }
        );
        setSound(newSound);
        setIsPlaying(true);

        await newSound.playAsync();

        newSound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            setIsPlaying(false);
          }
        });
      }
    } catch (error) {
      Alert.alert('Playback Error', error.message);
    }
  };

  /**
   * Cleanup on unmount
   */
  React.useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Text to Speech</Text>
        <Text style={styles.subtitle}>Convert text to natural-sounding speech</Text>
      </View>

      {/* Language Selector */}
      <LanguageSelector
        languages={languages}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
      />

      {/* Text Input */}
      <View style={styles.inputSection}>
        <Text style={styles.label}>Enter Your Text:</Text>
        <CustomInput
          placeholder="Type or paste your text here..."
          value={inputText}
          onChangeText={setInputText}
          multiline
          numberOfLines={5}
          editable={!generating}
          style={styles.textInput}
        />
        <Text style={styles.charCount}>{inputText.length}/500</Text>
      </View>

      {/* Generate Button */}
      <CustomButton
        title={generating ? 'Generating...' : 'Generate Speech'}
        onPress={handleGenerateSpeech}
        disabled={generating || !inputText.trim()}
      />

      {/* Audio Player */}
      {generatedAudioUri && (
        <AudioPlayer
          isPlaying={isPlaying}
          onPlayPress={handlePlayAudio}
          audioUri={generatedAudioUri}
        />
      )}

      {/* Loading Indicator */}
      {generating && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.accent} />
          <Text style={styles.loadingText}>Generating speech...</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  contentContainer: {
    padding: theme.spacing.large,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xlarge,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  inputSection: {
    marginVertical: theme.spacing.large,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  textInput: {
    minHeight: 120,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
    color: theme.colors.text,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    fontSize: 14,
    marginBottom: theme.spacing.small,
  },
  charCount: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    textAlign: 'right',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xlarge,
  },
  loadingText: {
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.medium,
    fontSize: 14,
  },
});

export default TextToSpeechScreen;
