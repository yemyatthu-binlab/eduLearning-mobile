import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import clsx from "clsx";
import React from "react";
import { Animated, Modal, View } from "react-native";

interface ResultModalProps {
  visible: boolean;
  isCorrect: boolean;
  isLast: boolean;
  onClose: () => void;
  scaleAnim: Animated.Value;
}

const ResultModal = ({
  visible,
  isCorrect,
  isLast,
  onClose,
  scaleAnim,
}: ResultModalProps) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
  >
    <View className="flex-1 justify-center items-center bg-black/50">
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
        }}
        className="w-4/5 bg-white p-6 rounded-2xl items-center"
      >
        {isCorrect ? (
          <Ionicons
            name="checkmark-circle"
            size={48}
            color="#4CAF50"
            className="mb-3"
          />
        ) : (
          <Ionicons
            name="close-circle"
            size={48}
            color="#F44336"
            className="mb-3"
          />
        )}
        <Text size="lg" center className="mb-5">
          {isCorrect
            ? isLast
              ? "Well done! You completed the quiz."
              : "Correct!"
            : "Try again!"}
        </Text>

        <Button
          size="xl"
          onPress={onClose}
          className={clsx("w-full rounded-xl", {
            "bg-success-400": isCorrect,
            "bg-error-400": !isCorrect,
          })}
        >
          <ButtonText size="md">
            {isCorrect ? (isLast ? "OK" : "Next") : "Try Again"}
          </ButtonText>
        </Button>
      </Animated.View>
    </View>
  </Modal>
);

export default ResultModal;
