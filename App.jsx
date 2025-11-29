// Fresh MVP Leaderboard App 
// ------------------------------------------------------
// - Loads players.json and events.json
// - Calculates MVP scores based on rules
// - Displays sorted leaderboard
// - Toggle button shows only top performers (score >= 20)
// ------------------------------------------------------

import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// ✅ Scoring rules
const SCORING_RULES = {
  TAKE_WICKET: 20,
  "50_RUNS_MILESTONE": 15,
  HIT_SIX: 2,
  HIT_FOUR: 1,
};

export default function App() {
  // State for raw data
  const [playerRecords, setPlayerRecords] = useState([]);
  const [matchEvents, setMatchEvents] = useState([]);

  // State for computed leaderboard
  const [mvpBoard, setMvpBoard] = useState([]);

  // UI state
  const [showTopPlayers, setShowTopPlayers] = useState(false);
  const [isBusy, setIsBusy] = useState(true);

  // ✅ Load JSON files
  useEffect(() => {
    const playersFile = require("./assets/players.json");
    const eventsFile = require("./assets/events.json");

    setPlayerRecords(playersFile);
    setMatchEvents(eventsFile);
    setIsBusy(false);
  }, []);

  // ✅ Compute MVP scores
  useEffect(() => {
    const scoreSheet = {};

    // Initialize players with score = 0
    playerRecords.forEach((pl) => {
      scoreSheet[pl.id] = { ...pl, points: 0 };
    });

    // Add points based on events
    matchEvents.forEach((ev) => {
      const pts = SCORING_RULES[ev.action] || 0;
      if (scoreSheet[ev.playerId]) {
        scoreSheet[ev.playerId].points += pts;
      } else {
        // Handle unknown player IDs
        scoreSheet[ev.playerId] = {
          id: ev.playerId,
          name: `Unknown ${ev.playerId}`,
          points: pts,
        };
      }
    });

    // Convert to array and sort descending
    const sortedBoard = Object.values(scoreSheet).sort(
      (a, b) => b.points - a.points
    );

    setMvpBoard(sortedBoard);
  }, [playerRecords, matchEvents]);

  // ✅ Apply filter (Top performers ≥ 20 points)
  const visibleBoard = showTopPlayers
    ? mvpBoard.filter((p) => p.points >= 20)
    : mvpBoard;

  // ✅ Show loader while reading files
  if (isBusy) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>🏆 MVP Leaderboard</Text>

      {/* Toggle Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowTopPlayers(!showTopPlayers)}
      >
        <Text style={styles.buttonText}>
          {showTopPlayers ? "Show All Players" : "Toggle Top Performers"}
        </Text>
      </TouchableOpacity>

      {/* Leaderboard List */}
      <FlatList
        data={visibleBoard}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            <Text style={styles.rank}>{index + 1}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.score}>{item.points}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  title: {
    color: "white",
    fontSize: 24,
    textAlign: "center",
    marginBottom: 16,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#22c55e",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonText: { fontWeight: "bold", color: "#042f2e", fontSize: 16 },
  row: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    marginBottom: 10,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  rank: { color: "#eab308", width: 30, fontWeight: "bold" },
  name: { flex: 1, color: "white", fontSize: 16 },
  score: { color: "#38bdf8", fontWeight: "bold", fontSize: 16 },
  loader: { flex: 1, alignItems: "center", justifyContent: "center" },
});
