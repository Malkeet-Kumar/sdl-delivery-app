import { makeAutoObservable, runInAction } from 'mobx';
import * as SecureStore from 'expo-secure-store';
import { BASE_API_URL } from '@constants/API';
import { ApiState, User } from '@types';

const STORAGE_KEY = 'auth_store_data';

interface IAuthData {
  user: User | null;
  isAuthenticated: boolean;
  socketToken: string | null;
}

export class AuthStore {
  isInitialized: boolean = false;

  _authState: ApiState = {
    isSuccess: null,
    isError: null,
    isLoading: false,
  };

  authData: IAuthData = {
    isAuthenticated: false,
    user: null,
    socketToken: null,
  };

  constructor() {
    makeAutoObservable(this);
    this.hydrate();
  }

  private async persist() {
    try {
      const data = JSON.stringify({
        authData: this.authData,
      });
      await SecureStore.setItemAsync(STORAGE_KEY, data);
    } catch (err) {
      console.error('Error saving auth store:', err);
    }
  }

  private async hydrate() {
    try {
      const data = await SecureStore.getItemAsync(STORAGE_KEY);
      if (!data) return;

      const parsed = JSON.parse(data);
      if (!parsed) return;

      runInAction(() => {
        this.authData = parsed.authData || this.authData;
        this.isInitialized = true;
      });
    } catch (err) {
      console.error('Error loading auth store:', err);
    }
  }

  async login(credentials: { email: string; password: string }) {
    this._authState = { isLoading: true, isSuccess: null, isError: null };

    try {
      const res = await fetch(`${BASE_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(credentials),
      });

      const responseJson = await res.json();

      if (!res.ok) {
        throw new Error(responseJson.message || 'Login failed');
      }

      runInAction(() => {
        this.authData = {
          isAuthenticated: true,
          user: responseJson.data.user,
          socketToken: responseJson.data.socketToken,
        };
        this._authState = {
          ...this._authState,
          isSuccess: 'Logged in successfully',
          isError: null,
        };
      });
    } catch (error: any) {
      runInAction(() => {
        this._authState = {
          ...this._authState,
          isSuccess: null,
          isError: error.message,
        };
        this.authData = {
          user: null,
          isAuthenticated: false,
          socketToken: null,
        };
      });
    } finally {
      runInAction(() => {
        this._authState.isLoading = false;
      });
      await this.persist();
    }
  }

  async logout() {
    runInAction(() => {
      this._authState = { isLoading: true, isSuccess: null, isError: null };
    });
    try {
      const res = await fetch(`${BASE_API_URL}/auth/logout`, {
        credentials: 'include',
      });
      if (res.ok) {
        runInAction(() => {
          this._authState = {
            isLoading: false,
            isSuccess: 'Logged out successfully',
            isError: null,
          };
        });
      } else {
        throw new Error('Logout request failed');
      }
    } catch (e) {
      runInAction(() => {
        this._authState = {
          isLoading: false,
          isSuccess: null,
          isError: (e as Error).message || 'Logout failed',
        };
      });
      return;
    } finally {
      runInAction(() => {
        this.authData = {
          isAuthenticated: false,
          user: null,
          socketToken: null,
        };
        this._authState = {
          isLoading: false,
          isSuccess: 'Logged out successfully',
          isError: null,
        };
      });
      await SecureStore.deleteItemAsync(STORAGE_KEY);
    }
  }

  init() {
    this.isInitialized = true;
  }

  get isLoggedIn(): boolean {
    return this.authData.isAuthenticated;
  }

  get user(): User | null {
    return this.authData.user;
  }

  get token(): string | null {
    return this.authData.socketToken;
  }

  get authState(): ApiState {
    return this._authState;
  }
}
