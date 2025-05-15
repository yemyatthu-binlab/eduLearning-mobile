import { Button, ButtonText } from "@/components/ui/button";
import { Modal, ModalBackdrop, ModalContent } from "@/components/ui/modal";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import clsx from "clsx";
import React from "react";

interface ResultModalProps {
  visible: boolean;
  isCorrect: boolean;
  isLast: boolean;
  onClose: () => void;
}

const ResultModal = ({
  visible,
  isCorrect,
  isLast,
  onClose,
}: ResultModalProps) => (
  <Modal isOpen={visible} onClose={onClose} size="lg">
    <ModalBackdrop disabled />
    <ModalContent className="items-center">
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
        className={clsx("w-full rounded-xl items-center justify-center", {
          "bg-success-400": isCorrect,
          "bg-error-400": !isCorrect,
        })}
      >
        <ButtonText size="md">
          {isCorrect ? (isLast ? "OK" : "Next") : "Try Again"}
        </ButtonText>
      </Button>
    </ModalContent>
  </Modal>
);

export default ResultModal;
