import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import * as FileSystem from "expo-file-system";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

const DocumentScreen = () => {
  const [pdfData, setPdfData] = useState<string | null>(null);

  useEffect(() => {
    const loadPdf = async () => {
      const remoteUrl =
        "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
      const localUri = FileSystem.documentDirectory + "sample.pdf";

      // Download and read PDF as base64
      await FileSystem.downloadAsync(remoteUrl, localUri);
      const base64 = await FileSystem.readAsStringAsync(localUri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      setPdfData(base64);
    };

    loadPdf();
  }, []);

  // Method 1: PDF.js Viewer (recommended)
  const pdfJsViewer = (base64: string) => `
    <html>
      <head>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
        <style>
          body { margin: 0; overflow: hidden }
          canvas { width: 100%!important; height: auto!important }
        </style>
      </head>
      <body>
        <canvas id="pdfCanvas"></canvas>
        <script>
          (async () => {
            const pdfData = atob("${base64}");
            const arrayBuffer = new ArrayBuffer(pdfData.length);
            const uintArray = new Uint8Array(arrayBuffer);
            
            for (let i = 0; i < pdfData.length; i++) {
              uintArray[i] = pdfData.charCodeAt(i);
            }

            const loadingTask = pdfjsLib.getDocument({ data: uintArray });
            const pdf = await loadingTask.promise;
            const page = await pdf.getPage(1);
            
            const viewport = page.getViewport({ scale: 1.5 });
            const canvas = document.getElementById('pdfCanvas');
            const context = canvas.getContext('2d');
            
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            
            await page.render({
              canvasContext: context,
              viewport: viewport
            }).promise;
          })();
        </script>
      </body>
    </html>
  `;

  // Method 2: Google Docs Viewer (requires internet)
  const googleDocsUrl = (base64: string) => {
    const dataUrl = `data:application/pdf;base64,${base64}`;
    return `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
      dataUrl
    )}`;
  };

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Document Screen
          </Text>
          {pdfData && (
            <WebView
              source={{ html: pdfJsViewer(pdfData) }}
              style={{ flex: 1, width: 500, height: 500 }}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
            />
          )}
        </View>
      </View>
    </DrawerMenu>
  );
};

export default DocumentScreen;
