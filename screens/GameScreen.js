import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

const GameScreen = ({ onBack }) => {
  const { t } = useContext(LanguageContext);
  const { colors } = useContext(ThemeContext);
  const [currentParagraph, setCurrentParagraph] = useState(1);

  const gameContent = [
    { chapter: 'chapter1', paragraph: 'paragraph1' },
    { chapter: 'chapter1', paragraph: 'paragraph2' },
    { chapter: 'chapter1', paragraph: 'paragraph3' },
    { chapter: 'chapter2', paragraph: 'paragraph4' },
    { chapter: 'chapter2', paragraph: 'paragraph5' },
    { chapter: 'chapter2', paragraph: 'paragraph6' },
    { chapter: 'chapter3', paragraph: 'paragraph7' },
    { chapter: 'chapter3', paragraph: 'paragraph8' },
    { chapter: 'chapter3', paragraph: 'paragraph9' },
  ];

  const currentContent = gameContent[currentParagraph - 1];
  const currentChapter = currentContent ? t(currentContent.chapter) : '';
  const currentText = currentContent ? t(currentContent.paragraph) : '';

  const handleNext = () => {
    if (currentParagraph < gameContent.length) {
      setCurrentParagraph(currentParagraph + 1);
    }
  };

  const handleBack = () => {
    if (currentParagraph > 1) {
      setCurrentParagraph(currentParagraph - 1);
    } else {
      if (onBack) {
        onBack();
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.chapterTitle, { color: colors.text }]}>
          {currentChapter}
        </Text>
        
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.paragraph, { color: colors.text }]}>
            {currentText}
          </Text>
        </View>

        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={[styles.navButton, { backgroundColor: colors.secondary }]}
            onPress={handleBack}
          >
            <Text style={[styles.navButtonText, { color: colors.text }]}>
              {currentParagraph === 1 ? t('back') : t('back')}
            </Text>
          </TouchableOpacity>

          {currentParagraph < gameContent.length && (
            <TouchableOpacity
              style={[styles.navButton, { backgroundColor: colors.button }]}
              onPress={handleNext}
            >
              <Text style={[styles.navButtonText, { color: colors.buttonText }]}>
                {t('next')}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 30,
    minHeight: 200,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  navButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default GameScreen;

