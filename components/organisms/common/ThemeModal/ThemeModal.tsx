import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  DimensionValue,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ModalPosition = "bottom" | "normal";
type ModalType = "default" | "simple" | "alternative" | "custom";

interface ThemeModalProps {
  visible: boolean;
  onClose: () => void;
  position?: ModalPosition;
  title?: string;
  type: ModalType;
  children?: React.ReactNode;
  modalHeight?: DimensionValue;
  contentContainerClassName?: string;
}

const ThemeModal: React.FC<ThemeModalProps> = ({
  visible,
  onClose,
  position = "normal",
  children,
  title,
  contentContainerClassName,
  modalHeight,
}) => {
  const { height: screenHeight } = Dimensions.get("window");
  const { top } = useSafeAreaInsets();

  const modalStyle =
    position === "bottom"
      ? { height: modalHeight }
      : {
          height:
            Platform.OS === "ios"
              ? screenHeight - top
              : screenHeight - top - 30,
        };

  return (
    <Modal
      onRequestClose={onClose}
      transparent
      visible={visible}
      animationType="fade"
    >
      <TouchableOpacity
        style={styles.backdrop}
        onPress={onClose}
        activeOpacity={1}
      />
      <View style={[styles.modalContainer, modalStyle]}>
        <View className="flex-row justify-center items-center mx-6">
          <Text size="xl" bold className="text-start mt-2">
            {title}
          </Text>
          <Pressable
            className="items-end mt-2 active:opacity-90"
            onPress={onClose}
          >
            <Ionicons name="close-outline" size={25} color={"#000"} />
          </Pressable>
        </View>
        <View className={`flex-1 px-2 my-2 ${contentContainerClassName}`}>
          {children}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  modalContainer: {
    position: "absolute",
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 0,
    bottom: 0,
  },
});

export default ThemeModal;
