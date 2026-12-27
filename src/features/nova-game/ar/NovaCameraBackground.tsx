import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useNovaTheme } from '@/theme';

interface NovaCameraBackgroundProps {
  fallbackSource?: ImageSourcePropType;
  children: (isUsingFallback: boolean) => ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * Shows the live rear camera when permission and camera hardware are available.
 * Falls back to the supplied static gameplay image when either is unavailable.
 */
export function NovaCameraBackground({
  fallbackSource,
  children,
  style,
}: NovaCameraBackgroundProps) {
  const { colors } = useNovaTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraAvailable, setCameraAvailable] = useState(Platform.OS !== 'web');
  const [cameraMountFailed, setCameraMountFailed] = useState(false);
  const permissionRequested = useRef(false);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      return;
    }

    let isMounted = true;

    void CameraView.isAvailableAsync()
      .then((available) => {
        if (isMounted) {
          setCameraAvailable(available);
        }
      })
      .catch(() => {
        if (isMounted) {
          setCameraAvailable(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (
      !cameraAvailable ||
      !permission ||
      permission.granted ||
      !permission.canAskAgain ||
      permissionRequested.current
    ) {
      return;
    }

    permissionRequested.current = true;
    void requestPermission().catch(() => {
      setCameraAvailable(false);
    });
  }, [cameraAvailable, permission, requestPermission]);

  const isUsingCamera =
    cameraAvailable && permission?.granted === true && !cameraMountFailed;

  return (
    <View style={[styles.container, style]}>
      {isUsingCamera ? (
        <CameraView
          active
          facing="back"
          onMountError={() => setCameraMountFailed(true)}
          style={StyleSheet.absoluteFill}
        />
      ) : fallbackSource ? (
        <Image
          resizeMode="cover"
          source={fallbackSource}
          style={[StyleSheet.absoluteFill, styles.fallbackImage]}
        />
      ) : (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: colors.surface.cameraPlaceholder },
          ]}
        />
      )}
      {children(!isUsingCamera)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  fallbackImage: {
    height: '100%',
    width: '100%',
  },
});
