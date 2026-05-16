import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import useHomeScreen from '../../hooks/useHomeScreen';
import CardButton from '../../components/home/CardButton';
import HomeHeader from '../../components/home/HomeHeader';
import { programData, defaultProgram } from '../../data/programHomeData';

const logo = require('../../assets/grad.png');

const HomeScreen = () => {
  const navigation = useNavigation();
  const { programId } = useHomeScreen();

  const { cards, header } = programData[programId] || defaultProgram;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <HomeHeader logo={logo} welcomeText={header.welcomeText} subtitle={header.subtitle} />

      <View style={styles.content}>
        {/* Section header */}
        <View style={styles.sectionHeader}>
          <Ionicons name="grid-outline" size={18} color={Colors.neutral[800]} />
          <Text style={styles.sectionTitle}>Quick Access</Text>
        </View>

        {cards.map((card, idx) => (
          <CardButton
            key={idx}
            title={card.title}
            description={card.description}
            iconName={card.iconName}
            iconFamily={card.iconFamily}
            accent={card.accent}
            accentBg={card.accentBg}
            onPress={() => navigation.navigate(card.screen)}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[100],
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.neutral[800],
  },
});

export default HomeScreen;