import { makeAutoObservable } from "mobx";
import * as Location from "expo-location";
import { io, Socket } from "socket.io-client";
import { Platform } from "react-native";
import { BASE_API_URL, BASE_SERVER_URL } from "@constants/API";

export class LocationStore {
  location: Location.LocationObject | null = null;
  socket: Socket | null = null;
  intervalId: any = null;

  constructor() {
    makeAutoObservable(this);
  }

  async initSocket() {
    this.socket = io(BASE_SERVER_URL + "/location", {
      transports: ["websocket"],
    });

    this.socket.on("connect", () => {
      console.log("Socket connected:", this.socket?.id);
    });
  }

  async requestPermission() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.error("Permission to access location was denied");
      return false;
    }

    if (Platform.OS !== "web") {
      const { status: bgStatus } =
        await Location.requestBackgroundPermissionsAsync();
      if (bgStatus !== "granted") {
        console.warn("Background permission not granted");
      }
    }

    return true;
  }

  async startTracking() {
    const hasPermission = await this.requestPermission();
    if (!hasPermission) return;

    await this.initSocket();

    // Send location every 3 seconds
    this.intervalId = setInterval(async () => {
      const location = await Location.getCurrentPositionAsync({});
      this.location = location;

      if (this.socket?.connected) {
        this.socket.emit("location", {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
    }, 3000);
  }

  stopTracking() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.socket?.disconnect();
    this.location = null;
  }
}
