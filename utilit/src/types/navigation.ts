import type {NavigatorScreenParams} from '@react-navigation/native';

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FilesTab: NavigatorScreenParams<FilesStackParamList>;
  ScannerTab: NavigatorScreenParams<ScannerStackParamList>;
  ConverterTab: NavigatorScreenParams<ConverterStackParamList>;
  PlayerTab: NavigatorScreenParams<PlayerStackParamList>;
};

export type HomeStackParamList = {
  Home: undefined;
};

export type FilesStackParamList = {
  FileManager: undefined;
  FolderView: {folderId: string; folderName: string};
  FileDetail: {fileId: string};
};

export type ScannerStackParamList = {
  ScannerHome: undefined;
  CameraScan: undefined;
  Crop: {imageUri: string};
  Enhance: {imageUri: string};
  ScanPreview: {pages: string[]};
};

export type ConverterStackParamList = {
  ConverterHome: undefined;
  DocumentConverter: {fileId?: string};
  AudioConverter: {fileId?: string};
  ImageConverter: {fileId?: string};
  ConversionProgress: {jobId: string};
  ConversionResult: {jobId: string};
};

export type PlayerStackParamList = {
  AudioLibrary: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  PDFReader: {fileId: string; filePath: string};
  AudioPlayer: {fileId: string; filePath: string};
  Settings: undefined;
  About: undefined;
};
