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
import DocumentPicker from 'react-native-document-picker';
import { theme } from '../theme/theme';
import CustomButton from '../components/CustomButton';
import { speechService } from '../services/speechService';

/**
 * AudioUploadScreen Component
 * Upload audio files from device storage for transcription
 */
const AudioUploadScreen = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  /**
   * Handle audio file selection
   */
  const handleSelectAudio = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.audio],
      });

      setSelectedFile({
        name: result[0].name,
        uri: result[0].uri,
        size: result[0].size,
      });
      setTranscribedText('');
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled file selection');
      } else {
        Alert.alert('Error', 'Failed to select file');
      }
    }
  };

  /**
   * Handle audio upload and transcription
   */
  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select an audio file first');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // Upload file to backend
      const response = await speechService.uploadAudioFile(
        selectedFile.uri,
        (progress) => {
          setUploadProgress(Math.round(progress.loaded / progress.total * 100));
        }
      );

      if (response.text) {
        setTranscribedText(response.text);
        Alert.alert('Success', 'Audio transcribed successfully');
      }
    } catch (error) {
      Alert.alert('Upload Error', error.message || 'Failed to upload audio');
      console.log('Upload error:', error);
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  /**
   * Clear selected file
   */
  const handleClearFile = () => {
    setSelectedFile(null);
    setTranscribedText('');
    setUploadProgress(0);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Upload Audio</Text>
        <Text style={styles.subtitle}>Select an audio file to transcribe</Text>
      </View>

      {/* File Selection */}
      <View style={styles.uploadSection}>
        <TouchableOpacity
          style={[
            styles.selectButton,
            selectedFile && styles.selectButtonActive,
          ]}
          onPress={handleSelectAudio}
          disabled={uploading}
        >
          <Text style={styles.selectButtonIcon}>📁</Text>
          <Text style={styles.selectButtonText}>
            {selectedFile ? 'Change File' : 'Select Audio File'}
          </Text>
        </TouchableOpacity>

        {/* Selected File Info */}
        {selectedFile && (
          <View style={styles.fileInfoContainer}>
            <View style={styles.fileInfo}>
              <Text style={styles.fileIcon}>🔊</Text>
              <View style={styles.fileDetails}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {selectedFile.name}
                </Text>
                <Text style={styles.fileSize}>
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </Text>
              </View>
            </View>

            {/* Progress Bar */}
            {uploading && uploadProgress > 0 && (
              <View style={styles.progressContainer}>
                <View
                  style={[
                    styles.progressBar,
                    { width: `${uploadProgress}%` },
                  ]}
                />
              </View>
            )}

            {/* Upload and Clear Buttons */}
            <View style={styles.buttonGroup}>
              <CustomButton
                title={uploading ? `Uploading ${uploadProgress}%` : 'Upload'}
                onPress={handleUpload}
                disabled={uploading}
                style={styles.uploadButton}
              />
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleClearFile}
                disabled={uploading}
              >
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Transcribed Text Display */}
      {transcribedText && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Transcribed Text:</Text>
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{transcribedText}</Text>
          </View>

          <CustomButton
            title="Copy Text"
            onPress={() => {
              Alert.alert('Copied', 'Text copied to clipboard');
            }}
          />
        </View>
      )}

      {/* Loading Indicator */}
      {uploading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.accent} />
          <Text style={styles.loadingText}>Processing audio file...</Text>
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
  uploadSection: {
    marginBottom: theme.spacing.xlarge,
  },
  selectButton: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.large,
    padding: theme.spacing.xlarge,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderStyle: 'dashed',
  },
  selectButtonActive: {
    borderColor: theme.colors.accent,
  },
  selectButtonIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.medium,
  },
  selectButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  fileInfoContainer: {
    marginTop: theme.spacing.large,
  },
  fileInfo: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.large,
    alignItems: 'center',
    marginBottom: theme.spacing.medium,
  },
  fileIcon: {
    fontSize: 32,
    marginRight: theme.spacing.medium,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: theme.spacing.small,
  },
  fileSize: {
    color: theme.colors.textSecondary,
    fontSize: 12,
  },
  progressContainer: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: theme.spacing.large,
  },
  progressBar: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: 3,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: theme.spacing.medium,
  },
  uploadButton: {
    flex: 1,
  },
  clearButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.borderRadius.medium,
    paddingVertical: theme.spacing.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButtonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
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

export default AudioUploadScreen;
