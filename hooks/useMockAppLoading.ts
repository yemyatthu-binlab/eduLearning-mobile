import { useEffect, useState } from "react";
import useDebounce from "./useDebounce";

const useMockAppLoading = () => {
  const [isLoading, setIsLoading] = useState(true);
  const startDebounce = useDebounce();

  useEffect(() => {
    startDebounce(() => {
      setIsLoading(false);
    }, 800);
  }, []);

  return isLoading;
};

export default useMockAppLoading;
