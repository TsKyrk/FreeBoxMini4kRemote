import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

// Indicateur du mode clavier, au milieu de l'en-tête : rappelle que les
// frappes partent vers la TV et affiche brièvement, en fondu, le dernier
// caractère envoyé.
export type Typed = { label: string; id: number };

export function KeyboardBanner({ typed }: { typed: Typed | null }) {
  const opacity = useRef(new Animated.Value(0)).current;

  // Chaque frappe (nouvel id) relance le fondu depuis le début.
  useEffect(() => {
    if (!typed) return;
    opacity.setValue(1);
    Animated.timing(opacity, { toValue: 0, duration: 900, delay: 200, useNativeDriver: true }).start();
  }, [typed, opacity]);

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      {typed ? (
        <Animated.Text style={[styles.typed, { opacity }]} numberOfLines={1}>
          {typed.label}
        </Animated.Text>
      ) : (
        <Text style={styles.hint}>Mode clavier</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    marginHorizontal: 8,
  },
  hint: {
    color: colors.accent,
    fontSize: 13,
  },
  typed: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '600',
  },
});
