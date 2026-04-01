import {useCallback} from 'react';
import {Platform, PermissionsAndroid} from 'react-native';

type PermissionType = 'camera' | 'storage' | 'microphone';

export function usePermissions() {
  const requestPermission = useCallback(
    async (type: PermissionType): Promise<boolean> => {
      if (Platform.OS !== 'android') {
        return true;
      }

      const apiLevel = Platform.Version;

      try {
        switch (type) {
          case 'camera': {
            const result = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.CAMERA,
              {
                title: 'Camera Permission',
                message: 'utilit needs access to your camera to scan documents.',
                buttonPositive: 'Allow',
                buttonNegative: 'Deny',
              },
            );
            return result === PermissionsAndroid.RESULTS.GRANTED;
          }

          case 'storage': {
            if (apiLevel >= 33) {
              const results = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
                PermissionsAndroid.PERMISSIONS.READ_MEDIA_AUDIO,
              ]);
              return (
                results[PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES] ===
                  PermissionsAndroid.RESULTS.GRANTED &&
                results[PermissionsAndroid.PERMISSIONS.READ_MEDIA_AUDIO] ===
                  PermissionsAndroid.RESULTS.GRANTED
              );
            } else {
              const result = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                {
                  title: 'Storage Permission',
                  message:
                    'utilit needs access to your files to manage documents.',
                  buttonPositive: 'Allow',
                  buttonNegative: 'Deny',
                },
              );
              return result === PermissionsAndroid.RESULTS.GRANTED;
            }
          }

          case 'microphone': {
            const result = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
              {
                title: 'Microphone Permission',
                message: 'utilit needs microphone access for audio features.',
                buttonPositive: 'Allow',
                buttonNegative: 'Deny',
              },
            );
            return result === PermissionsAndroid.RESULTS.GRANTED;
          }

          default:
            return false;
        }
      } catch {
        return false;
      }
    },
    [],
  );

  const checkPermission = useCallback(
    async (type: PermissionType): Promise<boolean> => {
      if (Platform.OS !== 'android') {
        return true;
      }

      const apiLevel = Platform.Version;

      switch (type) {
        case 'camera':
          return PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.CAMERA,
          );
        case 'storage':
          if (apiLevel >= 33) {
            const img = await PermissionsAndroid.check(
              PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
            );
            const audio = await PermissionsAndroid.check(
              PermissionsAndroid.PERMISSIONS.READ_MEDIA_AUDIO,
            );
            return img && audio;
          }
          return PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          );
        case 'microphone':
          return PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          );
        default:
          return false;
      }
    },
    [],
  );

  return {requestPermission, checkPermission};
}
