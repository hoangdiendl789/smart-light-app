import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LightControl from './LightControl';

const ParentControl = (): React.JSX.Element => {
  // State quản lý trạng thái bật/tắt đèn
  const [isLightOn, setIsLightOn] = useState<boolean>(false);
  // State quản lý độ sáng, luôn nằm trong khoảng 0 - 100
  const [brightness, setBrightness] = useState<number>(50);

  const toggleLight = (): void => {
    setIsLightOn(previousState => !previousState);
  };

  const increaseBrightness = (): void => {
    // Khi đèn tắt thì không cho thay đổi độ sáng
    if (!isLightOn) {
      return;
    }

    setBrightness(previousBrightness => Math.min(previousBrightness + 10, 100));
  };

  const decreaseBrightness = (): void => {
    // Khi đèn tắt thì không cho thay đổi độ sáng
    if (!isLightOn) {
      return;
    }

    setBrightness(previousBrightness => Math.max(previousBrightness - 10, 0));
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>===== COMPONENT CHA =====</Text>
        <Text style={styles.infoText}>
          Trạng thái đèn:{' '}
          <Text style={[styles.statusText, isLightOn ? styles.onText : styles.offText]}>
            {isLightOn ? 'ON' : 'OFF'}
          </Text>
        </Text>
        <Text style={styles.infoText}>Độ sáng hiện tại: {brightness}%</Text>

        <LightControl
          isLightOn={isLightOn}
          brightness={brightness}
          onToggleLight={toggleLight}
          onIncreaseBrightness={increaseBrightness}
          onDecreaseBrightness={decreaseBrightness}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
  },
  infoText: {
    fontSize: 17,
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
});

export default ParentControl;
