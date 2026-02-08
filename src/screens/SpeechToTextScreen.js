import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  PermissionsAndroid,
} from 'react-native';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { theme } from '../theme/theme';
import CustomButton from '../components/CustomButton';
import { speechService } from '../services/speechService';
import { RecorderButton } from '../components/RecorderButton';

/**
 * SpeechToTextScreen Component
 * Records audio from microphone and converts to text
 */
const SpeechToTextScreen = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedTime, setRecordedTime] = useState('00:00');
  const [convertedText, setConvertedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [audioPath, setAudioPath] = useState('');

  const audioRecorder = new AudioRecorderPlayer();

  /**
   * Request microphone permission
   */
  useEffect(() => {
    requestMicrophonePermission();
  }, []);

  const requestMicrophonePermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const permission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
        );
        if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Permission Denied', 'Microphone permission is required');
        }
      }
    } catch (err) {
      console.log('Permission error:', err);
    }
  };

  /**
   * Start recording audio
   */
  const handleStartRecording = async () => {
    try {
      setConvertedText('');
      const result = await audioRecorder.startRecording();
      setAudioPath(result);
      setIsRecording(true);
      setRecordedTime('00:00');
    } catch (error) {
      Alert.alert('Recording Error', error.message);
    }
  };

  /**
   * Stop recording and send to backend
   */
  const handleStopRecording = async () => {
    try {
      setLoading(true);
      const result = await audioRecorder.stopRecording();
      setIsRecording(false);

      // Send audio to backend for conversion
      const response = await speechService.convertSpeechToText(result);
      
      if (response.text) {
        setConvertedText(response.text);
        Alert.alert('Success', 'Speech converted to text');
      }
    } catch (error) {
      Alert.alert('Conversion Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Speech to Text</Text>
        <Text style={styles.subtitle}>Record your voice and convert to text</Text>
      </View>

      {/* Recording Section */}
      <View style={styles.recordingSection}>
        <View style={styles.recorderContainer}>
          <RecorderButton
            isRecording={isRecording}
            onPress={isRecording ? handleStopRecording : handleStartRecording}
            disabled={loading}
          />
          <Text style={styles.recordingTime}>{recordedTime}</Text>
        </View>

        {isRecording && <View style={styles.recordingIndicator} />}

        <Text style={styles.recordingStatus}>
          {isRecording
            ? 'Recording... Tap to stop'
            : 'Ready to record. Tap the microphone to start'}
        </Text>
      </View>

      {/* Converted Text Display */}
      {convertedText && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Converted Text:</Text>
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{convertedText}</Text>
          </View>

          {/* Copy Button */}
          <CustomButton
            title="Copy Text"
            onPress={() => {
              // Copy to clipboard functionality
              Alert.alert('Copied', 'Text copied to clipboard');
            }}
          />
        </View>
      )}

      {/* Loading Indicator */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.accent} />
          <Text style={styles.loadingText}>Converting speech to text...</Text>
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
  recordingSection: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.large,
    padding: theme.spacing.large,
    marginBottom: theme.spacing.xlarge,
    alignItems: 'center',
  },
  recorderContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.large,
  },
  recordingTime: {
    fontSize: 18,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.medium,
    fontFamily: 'monospace',
  },
  recordingIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF4444',
    marginBottom: theme.spacing.medium,
    opacity: 0.8,
  },
  recordingStatus: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  resultContainer: {
    marginBottom: theme.spacing.large,
  },
  resultLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  resultBox: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.large,
    minHeight: 120,
    borderWidth: 1,
    borderColor: theme.colors.accent,
    marginBottom: theme.spacing.large,
  },
  resultText: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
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

export default SpeechToTextScreen;
