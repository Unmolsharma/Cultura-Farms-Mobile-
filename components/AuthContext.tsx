import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import verfiyToken from "./functions/verifyToken";

interface UserInfo {
  username: string;
  password: string;
  name: string;
  email: string;
  farm: string;
  phone: string;
  country: string;
  city: string;
  farmType: string;
  farmAcerage: string;
  cropsGrown: string;
  farmAddress: string;
}

interface AuthProps {
  authState?: {
    token: string | null;
    authenticated: boolean | null;
    loading: boolean | null;
  };
  onRegister?: (props: UserInfo) => Promise<any>;
  onLogin?: (email: string, password: string) => Promise<any>;
  onLogout?: () => Promise<any>;
}

// will be stored in the secure storage as the koey for the jwt
const TOKEN_KEY = "mysecretkey";
export const API_URL = "https://cultura-backend-2.onrender.com";
const AuthContext = createContext<AuthProps>({});

export const AuthProvider = ({ children }: any) => {
  const [authState, setAuthState] = useState<{
    token: string | null;
    authenticated: boolean | null;
    loading: boolean | null;
  }>({
    token: null,
    authenticated: null,
    loading: true,
  });

  useEffect(() => {
    const loadToken = async () => {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      console.log({ token });
      const verified = await verfiyToken(token || "");
      if (token && verified) {
        setAuthState({
          token: token,
          authenticated: true,
          loading: false,
        });

        // axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      } else {
        // if the token cant be verified, remove it from local storage
        if (!verified) {
          await SecureStore.deleteItemAsync(TOKEN_KEY);

          // axios.defaults.headers.common["Authorization"] = "";
        }
        setAuthState((prev) => ({ ...prev, loading: false }));
      }
    };
    loadToken();
  }, []);

  const register = async (info: UserInfo) => {
    try {
      return await axios.post(`${API_URL}/auth/register`, { ...info });
    } catch (e) {
      console.log({ e });
      return { error: true, msg: (e as any).message };
    }
  };

  const login = async (username: string, password: string) => {
    try {
      const result = await axios.post(`${API_URL}/auth/login`, {
        username,
        password,
      });

      setAuthState({
        token: result.data.token,
        authenticated: true,
        loading: false,
      });

      // axios.defaults.headers.common[
      //   "Authorization"
      // ] = `Bearer ${result.data.token}`;
      await SecureStore.setItemAsync(TOKEN_KEY, result.data.token);
      return result;
    } catch (e) {
      return { error: true, msg: (e as any).message };
    }
  };
  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);

    // axios.defaults.headers.common["Authorization"] = "";
    setAuthState({
      token: null,
      authenticated: false,
      loading: false,
    });
  };
  const value = {
    onRegister: register,
    onLogin: login,
    onLogout: logout,
    authState,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
