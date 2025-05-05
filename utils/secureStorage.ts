import * as SecureStore from "expo-secure-store";

export const secureStorage = {
  saveToken: (token: string) => SecureStore.setItemAsync("TOKEN_KEY", token),
  getToken: () => SecureStore.getItemAsync("TOKEN_KEY"),
  removeToken: () => SecureStore.deleteItemAsync("TOKEN_KEY"),
};
