import { Alert, Platform } from 'react-native';

// Asks a yes/no question. Calls onYes only if the user says yes.
// On the web, Alert.alert has no buttons, so we use the browser's confirm().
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
