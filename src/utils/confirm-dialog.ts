import { Alert, Platform } from 'react-native';

export function askYesNo(question: string, yesText: string, noText: string, onYes: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(question)) {
      onYes();
    }
    return;
  }
  Alert.alert(question, undefined, [
    { text: noText, style: 'cancel' },
    { text: yesText, style: 'destructive', onPress: onYes },
  ]);
}
