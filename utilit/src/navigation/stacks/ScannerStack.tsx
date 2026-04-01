import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ScannerHomeScreen} from '@/screens/scanner/ScannerHomeScreen';
import {CameraScanScreen} from '@/screens/scanner/CameraScanScreen';
import {CropScreen} from '@/screens/scanner/CropScreen';
import {EnhanceScreen} from '@/screens/scanner/EnhanceScreen';
import {ScanPreviewScreen} from '@/screens/scanner/ScanPreviewScreen';
import type {ScannerStackParamList} from '@/types/navigation';

const Stack = createNativeStackNavigator<ScannerStackParamList>();

export function ScannerStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ScannerHome" component={ScannerHomeScreen} />
      <Stack.Screen name="CameraScan" component={CameraScanScreen} />
      <Stack.Screen name="Crop" component={CropScreen} />
      <Stack.Screen name="Enhance" component={EnhanceScreen} />
      <Stack.Screen name="ScanPreview" component={ScanPreviewScreen} />
    </Stack.Navigator>
  );
}
