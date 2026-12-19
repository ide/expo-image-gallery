import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import { useState, type JSX } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

export default function Page(): JSX.Element {
  const [preferHighDynamicRange, setPreferHighDynamicRange] = useState(true);

  return (
    <>
      <Stack.Screen options={{ title: 'HDR Images' }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.contentContainer}
      >
        <Text style={styles.description}>
          HDR images have a wider range of colors and brightness than standard
          dynamic range (SDR). On iOS 17 and later, expo-image renders HDR AVIF,
          HEIC, PNG, and JPEG images in extended dynamic range when
          preferHighDynamicRange is enabled. Support on Android and in web
          browsers varies by device and browser.
        </Text>
        {Platform.OS === 'ios' ? (
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Prefer high dynamic range</Text>
            <Switch
              value={preferHighDynamicRange}
              onValueChange={setPreferHighDynamicRange}
            />
          </View>
        ) : null}
        <View style={styles.gallery}>
          <View style={styles.row}>
            <View style={styles.item}>
              <Image
                source={require('../../assets/images/hdr-avif.avif')}
                contentFit="contain"
                preferHighDynamicRange={preferHighDynamicRange}
                style={styles.image}
              />
              <Text style={styles.label}>AVIF (HDR)</Text>
            </View>
            <View style={styles.item}>
              <Image
                source={require('../../assets/images/hdr-heic.heic')}
                contentFit="contain"
                preferHighDynamicRange={preferHighDynamicRange}
                style={styles.image}
              />
              <Text style={styles.label}>HEIC (HDR)</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.item}>
              <Image
                source={require('../../assets/images/hdr-png.png')}
                contentFit="contain"
                preferHighDynamicRange={preferHighDynamicRange}
                style={styles.image}
              />
              <Text style={styles.label}>PNG (HDR)</Text>
            </View>
            <View style={styles.item}>
              <Image
                source={require('../../assets/images/hdr-jpeg.jpg')}
                contentFit="contain"
                preferHighDynamicRange={preferHighDynamicRange}
                style={styles.image}
              />
              <Text style={styles.label}>JPEG (HDR)</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    alignItems: 'flex-start',
    padding: 18,
  },
  description: {
    marginBottom: 20,
  },
  toggleRow: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  toggleLabel: {
    fontWeight: '600',
    flexShrink: 1,
    marginRight: 12,
  },
  gallery: {
    alignSelf: 'stretch',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  item: {
    alignItems: 'center',
    padding: 20,
  },
  image: {
    width: 64,
    height: 64,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 8,
  },
});
