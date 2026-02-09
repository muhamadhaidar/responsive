import { MaterialIcons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BREAKPOINTS = {
  tablet: 768,
  largeTablet: 1024,
};

const featureCards = [
  {
    title: "Dashboard",
    description: "Ringkasan singkat performa bisnis Anda.",
    icon: "dashboard",
  },
  {
    title: "Calendar",
    description: "Atur jadwal meeting dan to-do secara terstruktur.",
    icon: "calendar-today",
  },
  {
    title: "Tasks",
    description: "Lacak progres tugas tim secara real-time.",
    icon: "check-circle",
  },
  {
    title: "Messages",
    description: "Komunikasi cepat antar anggota tim.",
    icon: "message",
  },
];

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= BREAKPOINTS.tablet;
  const isLargeTablet = width >= BREAKPOINTS.largeTablet;
  const isLandscape = width > height;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isLargeTablet
            ? styles.containerLargeTablet
            : isTablet
              ? styles.containerTablet
              : styles.containerMobile,
          isLandscape && styles.containerLandscape,
        ]}
      >
        <View
          style={[styles.hero, isTablet ? styles.heroTablet : styles.heroMobile]}
        >
          <View>
            <Text style={styles.overline}>
              {isLargeTablet ? "Large Tablet" : isTablet ? "Tablet" : "Mobile"}{" "}
              View
              {" • "}
              {isLandscape ? "Landscape" : "Portrait"}
            </Text>
            <Text style={styles.title}>Dashboard Responsive</Text>
            <Text style={styles.subtitle}>
              Contoh layout yang otomatis menyesuaikan tampilan tablet & ponsel.
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.cardGrid,
            isTablet ? styles.cardGridTablet : styles.cardGridMobile,
          ]}
        >
          {featureCards.map((card) => (
            <View
              key={card.title}
              style={[
                styles.card,
                isLargeTablet
                  ? styles.cardLargeTablet
                  : isTablet
                    ? styles.cardTablet
                    : styles.cardMobile,
              ]}
            >
              <MaterialIcons
                name={card.icon as any}
                size={32}
                color="#8AB4FF"
                style={styles.cardIcon}
              />
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  container: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  containerMobile: {
    alignItems: "stretch",
  },
  containerTablet: {
    maxWidth: 960,
    alignSelf: "center",
    width: "100%",
  },
  containerLargeTablet: {
    maxWidth: 1440,
    alignSelf: "center",
    width: "100%",
  },
  containerLandscape: {
    paddingHorizontal: 48,
  },
  hero: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#111C33",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  heroMobile: {
    alignItems: "flex-start",
  },
  heroTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
  },
  overline: {
    color: "#8AB4FF",
    letterSpacing: 1,
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#B8C6E3",
    fontSize: 16,
    marginTop: 8,
  },
  cardGrid: {
    flexWrap: "wrap",
    width: "100%",
  },
  cardGridMobile: {
    flexDirection: "column",
    gap: 12,
  },
  cardGridTablet: {
    flexDirection: "row",
    gap: 16,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#162544",
  },
  cardMobile: {
    width: "100%",
  },
  cardTablet: {
    width: "48%",
  },
  cardLargeTablet: {
    width: "32%", // approx for 3 columns with gap
  },
  cardIcon: {
    marginBottom: 12,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDesc: {
    color: "#B8C6E3",
    fontSize: 14,
    lineHeight: 20,
  },
});
