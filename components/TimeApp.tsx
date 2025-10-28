import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface ThemeConfig {
  gradientA1: string;
  gradientA2: string;
  hoursMinuteColor: string;
  secondColor: string;
}

type ThemeType = "themeStart" | "themeMid" | "themeEnd";

const TimeApp = (): JSX.Element => {
  const [selectedTheme, setSelectedTheme] = useState<ThemeType>("themeMid");

  const [HLeft, setHLeft] = useState<string>("12");
  const [MLeft, setMLeft] = useState<string>("12");
  const [SLeft, setSLeft] = useState<string>("12");

  const addZeroAtStart = (dgit: number): string => {
    return dgit < 10 ? `0${dgit}` : `${dgit}`;
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      const timeNow = new Date();
      const NextMidNight = new Date(
        timeNow.getFullYear(),
        timeNow.getMonth(),
        timeNow.getDate() + 1,
        0,
        0,
        0
      );

      const timeDifference = NextMidNight.getTime() - timeNow.getTime();

      const hoursLeft = Math.floor(timeDifference / (1000 * 60 * 60));
      const minutesLeft = Math.floor(
        (timeDifference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const secondsLeft = Math.floor((timeDifference % (1000 * 60)) / 1000);

      if (hoursLeft >= 6) setSelectedTheme("themeStart");
      else if (hoursLeft >= 3) setSelectedTheme("themeMid");
      else setSelectedTheme("themeEnd");

      setHLeft(addZeroAtStart(hoursLeft));
      setMLeft(addZeroAtStart(minutesLeft));
      setSLeft(addZeroAtStart(secondsLeft));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <LinearGradient
      colors={[
        Theme[selectedTheme].gradientA1,
        Theme[selectedTheme].gradientA2,
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View>
        <Text
          style={[
            styles.label,
            { color: Theme[selectedTheme].hoursMinuteColor },
          ]}
        >
          Time left for you today:
        </Text>
        <View style={styles.timeContainer}>
          <Text
            style={[
              styles.timeText,
              { color: Theme[selectedTheme].hoursMinuteColor },
            ]}
          >
            {HLeft}
          </Text>
          <Text
            style={[
              styles.unit,
              { color: Theme[selectedTheme].hoursMinuteColor },
            ]}
          >
            H
          </Text>
        </View>
        <View style={styles.timeContainer}>
          <Text
            style={[
              styles.timeText,
              { color: Theme[selectedTheme].hoursMinuteColor },
            ]}
          >
            {MLeft}
          </Text>
          <Text
            style={[
              styles.unit,
              { color: Theme[selectedTheme].hoursMinuteColor },
            ]}
          >
            M
          </Text>
        </View>
        <View style={styles.secondsContainer}>
          <Text
            style={[
              styles.secondsText,
              { color: Theme[selectedTheme].secondColor },
            ]}
          >
            {SLeft}s
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const Theme: Record<ThemeType, ThemeConfig> = {
  themeStart: {
    gradientA1: "#a4fff7ff",
    gradientA2: "#beffadae",
    hoursMinuteColor: "rgba(0, 92, 14, 1)",
    secondColor: "rgba(25, 126, 173, 1)",
  },
  themeMid: {
    gradientA1: "#ffe4a9ff",
    gradientA2: "#b7fff3ff",
    hoursMinuteColor: "rgba(0, 98, 90, 1)",
    secondColor: "rgba(10, 85, 120, 1)",
  },
  themeEnd: {
    gradientA1: "#b8c4ffff",
    gradientA2: "#ffbcbcff",
    hoursMinuteColor: "rgba(77, 0, 0, 1)",
    secondColor: "#74001bff",
  },
};

interface Styles {
  container: ViewStyle;
  label: TextStyle;
  timeContainer: ViewStyle;
  timeText: TextStyle;
  unit: TextStyle;
  secondsContainer: ViewStyle;
  secondsText: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: "monospace",
    fontSize: 16,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: -30,
  },
  timeText: {
    fontFamily: "monospace",
    fontSize: 120,
  },
  unit: {
    fontFamily: "monospace",
    fontSize: 16,
    marginBottom: 20,
  },
  secondsContainer: {
    width: 192,
  },
  secondsText: {
    fontFamily: "monospace",
    fontSize: 64,
    textAlign: "right",
  },
});

export default TimeApp;
