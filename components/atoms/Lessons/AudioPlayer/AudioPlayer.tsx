import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useAudioPlayer } from "expo-audio";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"; // Assuming a custom Text component or use the one from react-native
import colors from "tailwindcss/colors";

interface AudioPlayerProps {
  audioUri?: string;
}

const formatTime = (seconds: number) => {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const flooredSeconds = Math.floor(seconds);
  const min = Math.floor(flooredSeconds / 60);
  const sec = flooredSeconds % 60;
  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
};

const AudioPlayer = ({ audioUri }: AudioPlayerProps) => {
  const player = useAudioPlayer(audioUri);

  const [isSeeking, setIsSeeking] = useState(false);
  const [_, setForceReresh] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    if (player.isLoaded || !audioUri) {
      return;
    }
    const loadingInterval = setInterval(() => {
      console.log("Checking if player is loaded...");
      if (player.isLoaded) {
        setForceReresh((prev) => !prev);
        clearInterval(loadingInterval);
      }
    }, 600);
    return () => {
      clearInterval(loadingInterval);
    };
  }, [player, audioUri]);

  useEffect(() => {
    const updateCurrentTime = () => {
      if (player.playing && !isSeeking) {
        setCurrentTime(player.currentTime);
      }

      animationFrameRef.current = requestAnimationFrame(updateCurrentTime);
    };

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(updateCurrentTime);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, isSeeking, player]);

  const handlePlayPause = () => {
    if (!player.isLoaded) return;
    if (player.playing) {
      player.pause();
      setIsPlaying(false);
    } else {
      player.play();
      setIsPlaying(true);
    }
  };

  const handleSlidingStart = () => {
    if (!player.isLoaded) return;
    setIsSeeking(true);
    if (isPlaying) player.pause();
  };

  const handleValueChange = (value: number) => {
    setCurrentTime(value);
  };

  const handleSlidingComplete = async (value: number) => {
    if (!player.isLoaded) return;
    await player.seekTo(value);
    setIsSeeking(false);
    if (isPlaying) {
      player.play();
    }
  };

  const handleForward = () => {
    if (!player.isLoaded) return;
    const newTime = Math.min(player.duration, currentTime + 10);
    player.seekTo(newTime);
    setCurrentTime(newTime);
  };

  const handleBackward = () => {
    if (!player.isLoaded) return;
    const newTime = Math.max(0, currentTime - 10);
    player.seekTo(newTime);
    setCurrentTime(newTime);
  };

  if (!audioUri) {
    return null;
  }

  return (
    <View style={styles.container} className="mt-2">
      <TouchableOpacity onPress={handlePlayPause} disabled={!player.isLoaded}>
        <Ionicons
          name={isPlaying ? "pause" : "play"}
          size={24}
          color={player.isLoaded ? colors.slate[700] : colors.slate[400]}
        />
      </TouchableOpacity>

      <Text style={styles.timeText}>{formatTime(currentTime)}</Text>

      <Slider
        style={{ flex: 1, marginHorizontal: 8 }}
        value={currentTime}
        minimumValue={0}
        maximumValue={player.duration || 1}
        disabled={!player.isLoaded}
        onValueChange={handleValueChange}
        onSlidingStart={handleSlidingStart}
        onSlidingComplete={handleSlidingComplete}
        minimumTrackTintColor={colors.blue[500]}
        maximumTrackTintColor={colors.slate[300]}
        thumbTintColor={colors.blue[500]}
      />

      <Text style={styles.timeText}>{formatTime(player.duration)}</Text>

      <TouchableOpacity
        onPress={handleBackward}
        disabled={!player.isLoaded}
        style={styles.controlButton}
      >
        {/* <Ionicons
          name="play-back-outline"
          size={24}
          color={player.isLoaded ? colors.slate[700] : colors.slate[400]}
        /> */}
        <MaterialIcons
          name="replay-10"
          size={24}
          color={player.isLoaded ? colors.slate[700] : colors.slate[400]}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleForward}
        disabled={!player.isLoaded}
        style={styles.controlButton}
      >
        {/* <Ionicons
          name="play-forward-outline"
          size={24}
          color={player.isLoaded ? colors.slate[700] : colors.slate[400]}
        /> */}
        <MaterialIcons
          name="forward-10"
          size={24}
          color={player.isLoaded ? colors.slate[700] : colors.slate[400]}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    padding: 12,
    backgroundColor: colors.slate[50],
    borderRadius: 12,
  },
  timeText: {
    fontSize: 14,
    color: colors.slate[600],
    width: 48,
    textAlign: "center",
  },
  controlButton: {
    marginLeft: 8,
  },
});

export default AudioPlayer;
