import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type LightControlProps = {
  isLightOn: boolean;
  brightness: number;
  onToggleLight: () => void;
  onIncreaseBrightness: () => void;
  onDecreaseBrightness: () => void;
};

const LightControl = ({
  isLightOn,
  brightness,
  onToggleLight,
  onIncreaseBrightness,
  onDecreaseBrightness,
}: LightControlProps): React.JSX.Element => {
  const brightnessDisabled = !isLightOn;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>===== COMPONENT CON =====</Text>

      <View style={styles.bulbWrapper}>
        <View
          style={[
            styles.bulbGlass,
            isLightOn ? styles.bulbOn : styles.bulbOff,
            {
              opacity: isLightOn ? 0.4 + brightness / 170 : 0.35,
            },
          ]}
        >
          <Text style={styles.bulbIcon}>💡</Text>
        </View>
        <View style={styles.bulbBase} />
      </View>

      <Text style={styles.infoText}>
        Trạng thái nhận từ cha:{' '}
        <Text style={[styles.statusText, isLightOn ? styles.onText : styles.offText]}>
          {isLightOn ? 'ON' : 'OFF'}
        </Text>
      </Text>
      <Text style={styles.infoText}>Độ sáng nhận từ cha: {brightness}%</Text>

      <Pressable style={styles.button} onPress={onToggleLight}>
        <Text style={styles.buttonText}>{isLightOn ? 'Turn OFF Light' : 'Turn ON Light'}</Text>
      </Pressable>

      <Pressable
        style={[styles.button, brightnessDisabled && styles.disabledButton]}
        onPress={onIncreaseBrightness}
        disabled={brightnessDisabled}
      >
        <Text style={styles.buttonText}>Increase Brightness</Text>
      </Pressable>

      <Pressable
        style={[styles.button, brightnessDisabled && styles.disabledButton]}
        onPress={onDecreaseBrightness}
        disabled={brightnessDisabled}
      >
        <Text style={styles.buttonText}>Decrease Brightness</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    borderRadius: 16,
    padding: 18,
    backgroundColor: '#eef4ff',
    borderWidth: 1,
    borderColor: '#c7d2fe',
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#1e3a8a',
    marginBottom: 16,
  },
  bulbWrapper: {
    alignItems: 'center',
    marginBottom: 18,
  },
  bulbGlass: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  bulbOn: {
    backgroundColor: '#fde68a',
    borderColor: '#f59e0b',
  },
  bulbOff: {
    backgroundColor: '#9ca3af',
    borderColor: '#6b7280',
  },
  bulbIcon: {
    fontSize: 42,
  },
  bulbBase: {
    width: 34,
    height: 18,
    backgroundColor: '#6b7280',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    marginTop: -4,
  },
  infoText: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  statusText: {
    fontWeight: '700',
  },
  onText: {
    color: '#16a34a',
  },
  offText: {
    color: '#dc2626',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#94a3b8',
  },
  buttonText: {
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default LightControl;
