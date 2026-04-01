import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {ShieldWarning} from 'phosphor-react-native';
import {EmptyState} from './EmptyState';
import {usePermissions} from '@/hooks/usePermissions';
import {useTheme} from '@/theme';

interface Props {
  permission: 'camera' | 'storage' | 'microphone';
  children: React.ReactNode;
}

export function PermissionGate({permission, children}: Props) {
  const [granted, setGranted] = useState<boolean | null>(null);
  const {checkPermission, requestPermission} = usePermissions();
  const {colors} = useTheme();

  useEffect(() => {
    checkPermission(permission).then(setGranted);
  }, [permission, checkPermission]);

  if (granted === null) {
    return null;
  }

  if (!granted) {
    return (
      <View style={{flex: 1}}>
        <EmptyState
          icon={<ShieldWarning size={48} color={colors.warning} weight="duotone" />}
          title="Permission Required"
          description={`Please grant ${permission} access to use this feature.`}
          actionLabel="Grant Access"
          onAction={async () => {
            const result = await requestPermission(permission);
            setGranted(result);
          }}
        />
      </View>
    );
  }

  return <>{children}</>;
}
