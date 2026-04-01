import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {FileManagerScreen} from '@/screens/files/FileManagerScreen';
import {FolderViewScreen} from '@/screens/files/FolderViewScreen';
import {FileDetailScreen} from '@/screens/files/FileDetailScreen';
import type {FilesStackParamList} from '@/types/navigation';

const Stack = createNativeStackNavigator<FilesStackParamList>();

export function FilesStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="FileManager" component={FileManagerScreen} />
      <Stack.Screen name="FolderView" component={FolderViewScreen} />
      <Stack.Screen name="FileDetail" component={FileDetailScreen} />
    </Stack.Navigator>
  );
}
