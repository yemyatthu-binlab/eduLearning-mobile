import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import * as FileSystem from "expo-file-system";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

const DocumentScreen = () => {
  const [pdfUri, setPdfUri] = useState<string | null>(null);

  useEffect(() => {
    const downloadPdf = async () => {
      const remoteUrl =
        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
      const localUri = FileSystem.documentDirectory + "sample.pdf";

      const fileInfo = await FileSystem.getInfoAsync(localUri);
      if (!fileInfo.exists) {
        await FileSystem.downloadAsync(remoteUrl, localUri);
        console.log("aa", localUri);
      }
      console.log("bb", fileInfo);

      setPdfUri(localUri);
    };

    downloadPdf();
  }, []);

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Document Screen
          </Text>
          {pdfUri ? (
            <WebView
              source={{
                uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                  pdfUri ?? ""
                )}`,
              }}
              style={{
                flex: 1,
                backgroundColor: "#000",
                width: 400,
                height: 500,
              }}
              originWhitelist={["*"]}
              startInLoadingState
            />
          ) : (
            <View></View>
          )}
        </View>
      </View>
    </DrawerMenu>
  );
};

export default DocumentScreen;
