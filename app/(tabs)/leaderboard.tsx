import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, View } from 'react-native';

// Custom themed components (you already have these in your project)
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

// Import mock JSON data
import events from '../../assets/events.json';
import players from '../../assets/players.json';


// ✅ MVP scoring rules
const scoringRules: Record<string, number> = {
  TAKE_WICKET: 20,
  '50_RUNS_MILESTONE': 15,
  HIT_SIX: 2,
  HIT_FOUR: 1,
};

export default function LeaderboardScreen() {
  // State to hold calculated leaderboard
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  // State to toggle top performers filter
  const [showTopPerformers, setShowTopPerformers] = useState(false);

  useEffect(() => {
    // Step 1: Calculate scores for each player
    const scores: Record<number, number> = {};

    events.forEach((event) => {
      const points = scoringRules[event.action] || 0;
      scores[event.playerId] = (scores[event.playerId] || 0) + points;
    });

    // Step 2: Merge scores with player names
    const calculated = players.map((player) => ({
      id: player.id,
      name: player.name,
      score: scores[player.id] || 0,
    }));

    // Step 3: Sort players by score (highest first)
    calculated.sort((a, b) => b.score - a.score);

    // Save to state
    setLeaderboard(calculated);
  }, []);

  // Step 4: Apply filter if "Toggle Top Performers" is active
  const displayedData = showTopPerformers
    ? leaderboard.filter((p) => p.score >= 20)
    : leaderboard;

  return (
    <ThemedView style={styles.container}>
      {/* Title */}
      <ThemedText type="title">Player Stats Leaderboard 🏆</ThemedText>

      {/* Toggle button */}
      <Button
        title={showTopPerformers ? 'Show All Players' : 'Toggle Top Performers'}
        onPress={() => setShowTopPerformers(!showTopPerformers)}
      />

      {/* Leaderboard list */}
      <FlatList
        data={displayedData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            {/* Rank + Name */}
            <ThemedText type="defaultSemiBold">
              {index + 1}. {item.name}
            </ThemedText>
            {/* Score */}
            <ThemedText>{item.score} pts</ThemedText>
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
});
