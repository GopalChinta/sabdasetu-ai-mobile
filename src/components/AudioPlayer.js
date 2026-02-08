import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  Animated,
} from 'react-native';
import { theme } from '../theme/theme';
import CustomButton from './CustomButton';

/**
 * AudioPlayer Component
 * Reusable component for playing audio
 */
export const AudioPlayer = ({
  isPlaying,
  onPlayPress,
  audioUri,
}) => {
  const [duration, setDuration] = React.useState('0:00');
  const [currentTime, setCurrentTime] = React.useState('0:00');
  const progressAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    // Simulate progress animation
    if (isPlaying) {
      Animated.loop(
        Animated.timing(progressAnim, {
          toValue: 100,
          duration: 30000, // Assume 30 second audio
          useNativeDriver: false,
        })
      ).start();
    } else {
      progressAnim.setValue(0);
    }
  }, [isPlaying, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Generated Audio:</Text>

      <View style={styles.playerContainer}>
        {/* Play Button */}
        <TouchableOpacity
          style={[
            styles.playButton,
            isPlaying && styles.playButtonActive,
          ]}
          onPress={onPlayPress}
        >
          <Text style={styles.playButtonIcon}>
            {isPlaying ? '⏸️' : '▶️'}
          </Text>
        </TouchableOpacity>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                { width: progressWidth },
              ]}
            />
          </View>

          {/* Time Labels */}
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{currentTime}</Text>
            <Text style={styles.timeText}>{duration}</Text>
          </View>
        </View>
      </View>

      {/* Download Button */}
      <CustomButton
        title="Download Audio"
        onPress={() => {
          // Download functionality
        }}
        variant="secondary"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: theme.spacing.xlarge,
    marginBottom: theme.spacing.large,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },
  playerContainer: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.large,
    padding: theme.spacing.large,
    marginBottom: theme.spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.large,
  },
  playButtonActive: {
    backgroundColor: '#FF4444',
  },
  playButtonIcon: {
    fontSize: 28,
  },
  progressSection: {
    flex: 1,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: theme.spacing.small,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontFamily: 'monospace',
  },
});
