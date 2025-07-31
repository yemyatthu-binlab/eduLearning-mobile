import { Platform } from "react-native";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const isIOS = Platform.OS === "ios";

type FormatApiPathOptions = {
  useAppPrefix?: boolean;
  version?: "v1" | "v2";
};

const formatApiPath = (
  endpoint: string,
  options: FormatApiPathOptions = {}
) => {
  const { useAppPrefix = false, version = "v1" } = options;

  const prefixParts = [];
  if (useAppPrefix) prefixParts.push("app");
  if (version) prefixParts.push(version);

  const prefix = prefixParts.join("/");
  return `${prefix}/${endpoint}`.replace(/\/+/g, "/");
};

const trimStr = (str: string, maxLength: number) => {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
};

const isContainMyanmarTextAndIos = (text: string): boolean => {
  const myanmarRegex = /[\u1000-\u109F\uAA60-\uAA7F\uA9E0-\uA9FF]/;
  return myanmarRegex.test(text) && Platform.OS === "ios";
};

export { blurhash, formatApiPath, isContainMyanmarTextAndIos, isIOS, trimStr };

