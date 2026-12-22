import React, { useEffect } from 'react';
import { Keyboard, StyleSheet, TextInput } from 'react-native';
import { RemoteService } from '../services/RemoteService';

// Mode clavier : un champ invisible fait apparaître le clavier du téléphone
// et chaque frappe part vers le champ de texte ouvert sur la TV.
//
// Le champ contient en permanence un caractère « témoin » : ce qui s'ajoute
// après lui est du texte tapé, et sa disparition signale un effacement (sans
// lui, la touche d'effacement ne produirait aucun événement sur un champ
// vide). Comme `value` ne change jamais, React Native remet le champ à
// l'état initial après chaque frappe.
const SENTINEL = ' ';
const SELECTION = { start: SENTINEL.length, end: SENTINEL.length };

type Props = {
  active: boolean;
  onTyped: (label: string) => void;
  onClose: () => void;
};

function commonPrefixLength(a: string, b: string) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

export function KeyboardCapture({ active, onTyped, onClose }: Props) {
  useEffect(() => {
    if (!active) return undefined;
    // Le bouton Retour d'Android ferme le clavier sans retirer le focus du
    // champ : on quitte alors le mode clavier.
    const subscription = Keyboard.addListener('keyboardDidHide', onClose);
    return () => subscription.remove();
  }, [active, onClose]);

  const handleChangeText = (text: string) => {
    const kept = commonPrefixLength(SENTINEL, text);
    for (let i = kept; i < SENTINEL.length; i++) {
      RemoteService.erase();
      onTyped('⌫');
    }
    const inserted = text.slice(kept);
    if (inserted) {
      RemoteService.text(inserted);
      onTyped(inserted === ' ' ? '␣' : inserted);
    }
  };

  if (!active) return null;

  return (
    <TextInput
      autoFocus
      style={styles.hidden}
      value={SENTINEL}
      selection={SELECTION}
      onChangeText={handleChangeText}
      onSubmitEditing={() => {
        RemoteService.text('\n');
        onTyped('⏎');
      }}
      onBlur={onClose}
      submitBehavior="submit"
      returnKeyType="send"
      // Sans suggestions ni correction automatique, le clavier envoie chaque
      // caractère au fil de la frappe au lieu de mots entiers recomposés.
      keyboardType="visible-password"
      autoCapitalize="none"
      autoCorrect={false}
      spellCheck={false}
      autoComplete="off"
      importantForAutofill="no"
      caretHidden
    />
  );
}

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});
