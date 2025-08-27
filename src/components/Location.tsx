import { useStore } from "@hooks/useStore";
import { useEffect } from "react";

const Location = () => {
  const { locationStore } = useStore();

  useEffect(() => {
    locationStore.startTracking();
  }, []);

  return null;
};

export default Location;
