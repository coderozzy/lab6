import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LanguageContext } from '../context/LanguageContext';
import { ThemeContext } from '../context/ThemeContext';

const WelcomeScreen = ({ onStartGame }) => {
  const { language, changeLanguage, t } = useContext(LanguageContext);
  const { theme, changeTheme, colors } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{t('welcome')}</Text>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('selectLanguage')}
          </Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={[
                styles.optionButton,
                language === 'en' && styles.selectedButton,
                { backgroundColor: language === 'en' ? colors.primary : colors.secondary }
              ]}
              onPress={() => changeLanguage('en')}
            >
              <Text style={[
                styles.optionText,
                { color: language === 'en' ? colors.buttonText : colors.text }
              ]}>
                {t('english')}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.optionButton,
                language === 'tr' && styles.selectedButton,
                { backgroundColor: language === 'tr' ? colors.primary : colors.secondary }
              ]}
              onPress={() => changeLanguage('tr')}
            >
              <Text style={[
                styles.optionText,
                { color: language === 'tr' ? colors.buttonText : colors.text }
              ]}>
                {t('turkish')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('selectTheme')}
          </Text>
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={[
                styles.optionButton,
                theme === 'light' && styles.selectedButton,
                { backgroundColor: theme === 'light' ? colors.primary : colors.secondary }
              ]}
              onPress={() => changeTheme('light')}
            >
              <Text style={[
                styles.optionText,
                { color: theme === 'light' ? colors.buttonText : colors.text }
              ]}>
                {t('light')}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.optionButton,
                theme === 'dark' && styles.selectedButton,
                { backgroundColor: theme === 'dark' ? colors.primary : colors.secondary }
              ]}
              onPress={() => changeTheme('dark')}
            >
              <Text style={[
                styles.optionText,
                { color: theme === 'dark' ? colors.buttonText : colors.text }
              ]}>
                {t('dark')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.startButton, { backgroundColor: colors.button }]}
          onPress={onStartGame}
        >
          <Text style={[styles.startButtonText, { color: colors.buttonText }]}>
            {t('startGame')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  optionButton: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  selectedButton: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  startButton: {
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    minWidth: 200,
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;

