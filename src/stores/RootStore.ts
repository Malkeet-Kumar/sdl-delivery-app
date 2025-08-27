import { AuthStore } from "./AuthStore";
import { LocationStore } from "./LocationStore";

export class RootStore {
  authStore: AuthStore;
  locationStore: LocationStore;

  constructor() {
    this.authStore = new AuthStore();
    this.locationStore = new LocationStore();
  }
}
