import { useContext } from "react";
import { RootStore } from "src/stores/RootStore";
import { StoreContext } from "@context/StoreContext";
export const useStore = (): RootStore => {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return store;
};
