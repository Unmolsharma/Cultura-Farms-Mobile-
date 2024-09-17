// import { createContext, useContext, useEffect, useState } from "react";
// import axios from "axios";
// import * as SecureStore from "expo-secure-store";
// import verfiyToken from "./functions/verifyToken";

import axios from "axios";
import { Alert } from "react-native";
import { API_URL, useAuth } from "./AuthContext";
import { useEffect, useState } from "react";
import { router } from "expo-router";

// interface UserInfo {
//   username: string;
//   password: string;
//   name: string;
//   email: string;
//   farm: string;
//   phone: string;
//   country: string;
//   city: string;
//   farmType: string;
//   farmAcerage: string;
//   cropsGrown: string;
// }

// interface AuthProps {
//   authState?: {
//     token: string | null;
//     authenticated: boolean | null;
//     loading: boolean | null;
//   };
//   onRegister?: (props: UserInfo) => Promise<any>;
//   onLogin?: (email: string, password: string) => Promise<any>;
//   onLogout?: () => Promise<any>;
// }

// const AuthContext = createContext<AuthProps>({});

// from fetching /user/me
interface UserData {
  latitude: number;
  _id: string;
  username: string;
  name: string;
  farm: string;
  city?: string;
  password: string;
  __v: number;
  alert: boolean;
  dateAdded: string;
  latitute?: number; // Note: There seems to be a typo in the data ("latitute" instead of "latitude")
  longitude: number;
  thresholdTemperature: number;
  address?: string;
}

interface NoteData {
  _id: string;
  userId: string;
  cropType: string;
  title: string;
  date: Date;
  noteText: string;
}

interface CropData {
  _id: string;
  userId: string;
  cropType: string;
  address: string;
  plantedDate: string;
  relativeMaturity: number;
  daysToMaturity: number;
  growingDegreeDays: number;
  growthStagesData: GrowthStage[]; // Assuming GrowthStage is another interface or type definition
  forecastedGDD?: any[] | null; // Adjust the type accordingly
  __v: number;
  historicalGDD?: number | null; // Adjust the type accordingly
}



interface GrowthStage {
  stage: string;
  date: string;
  recommendation: string;
  summary: string;
  _id: string;
}

interface MonthlyTrendData {
  _id: string; // Assuming _id is a date string
  totalAmount: number;
}

// Interface for the array of MonthlyTrendData
interface MonthlyTrends {
  [index: number]: MonthlyTrendData;
}

interface Analytics {
  lastWeekResults: LastWeekResult[];
  totalExpense: number;
  totalRevenue: number;
}

interface LastWeekResult {
  _id: string;
  name: string;
  date: string;
  type: string;
  expenditureType?: string; // Assuming this property is optional and might be present in some cases
  amount: number;
  userId: string;
  __v: number;
}

// Product Trends interface
interface ProductTrend {
  _id: string;
  expenditureType: string;
  totalAmount: number;
  mostCommonName: string;
  count: number;
}

interface FinancePoint { 
  _id: string; 
  userId: string,
  financeDate: string, 
  name: string, 
  financeType: string, 
  category: string,
  amount: number, 
}

export const fetchData = (token: string) => (route: string, onComplete: Function) => {
  return axios
    .get(API_URL + route, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => onComplete(res?.data))
    .catch((e) => console.log(e + route));
};
// TODO: use context to prevent refetching of the same data
interface HomePageData {
  user: UserData;
  crops: [CropData];
  monthlyTrends: MonthlyTrendData;
}

export const useCropData = (cropId: string): CropData | null => {
  const { authState } = useAuth();

  const [cropData, setCropData] = useState<CropData | null>(null);

  useEffect(() => {
    fetchData(authState?.token || "")(`/crops/${cropId}`, (res: any) =>
      setCropData(res || [])
    );
  }, [authState, cropId]);

  return cropData;
};

export const useNoteData = (notesId: string): NoteData | null => {
  const { authState } = useAuth();

  const [noteData, setNoteData] = useState<NoteData | null>(null);

  useEffect(() => {
    fetchData(authState?.token || "")(`/notes/${notesId}`, (res: any) =>
      setNoteData(res || [])
    );
  }, [authState]);

  return noteData;
};

export const useNotesData = () => {
  const { authState } = useAuth();
  const [notes, setNotes] = useState<NoteData[]>([]);

  useEffect(() => {
    fetchData(authState?.token || "")("/notes", (res: any) =>
      setNotes(res || [])
    );
  }, [authState]);

  return notes;
};

export const deleteNote = (notesId: string, token: string) => {
  axios
    .delete(API_URL + `/notes/${notesId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      router.back();
      Alert.alert("Note deleted!");
    })
    .catch((e) => Alert.alert("Unable to delete your Note!"));
};

export const addNote = (
  cropType: string,
  title: string,
  date: Date,
  token: string,
  noteText: string,
) => {
  axios
    .post(
      API_URL + `/notes/add`,
      { cropType, title, date, noteText },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    .then((res) => {
      router.back();
      Alert.alert("Note added!");
    })
    .catch((e) =>{console.error(e.response.data); Alert.alert("Unable to add Note!")});
  // TODO: refetch on add
};

export const useHomeData = (trigger: number) => {
  const { authState } = useAuth();
  const [user, setUser] = useState<UserData | null>(null);
  const [crops, setCrops] = useState<[CropData] | null>(null);
  const [monthlyTrendData, setMonthlyTrendData] =
    useState<MonthlyTrendData | null>(null);

  useEffect(() => {
    fetchData(authState?.token || "")("/user/me", (res: any) =>
      setUser(res?.user)
    );
    fetchData(authState?.token || "")("/crops", (res: any) =>
      setCrops(res || [])
    );
    fetchData(authState?.token || "")(
      "/finances/getMonthlyTrends",  (res: any) => // changed from getMonthlyExpenses -- should bring in both expenses and revenue, need to specify type
      setMonthlyTrendData(res || [])
    );
  }, [authState, trigger]);

  return { user, crops, monthlyTrendData };
};

// Fetches expences and revenue data for past year
export const useMonthlyAnalyticsData = (trigger: number) => {
  const { authState } = useAuth();
  const [monthlyTrendData, setMonthlyTrendData] =
    useState<MonthlyTrendData | null>(null);
    
  useEffect(() => {
    getLast6Months(authState?.token || "", setMonthlyTrendData)
  }, [authState, trigger]);

  async function getLast6Months(token: string, setMonthlyTrendData: any){
    // Loop through each every month from past 6 months
    const date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth();
    let months: {[key: number]: {[key: number]: any}} = {};
    
    for (let i = 0; i < 6; i++) {

      var startDate = new Date(year, month, 1).toISOString().split('T', 1)[0];
      var endDate = new Date(year, month + 1, 0).toISOString().split('T', 1)[0]; 
      
      if (months[year] == null) months[year] = {}

      months[year][month] =  await getFinancesByDateInterval(token, startDate, endDate)
      month = month - 1;
      if (month < 0) {
        month = 11;
        year = year - 1;
      }
    }
    setMonthlyTrendData(months)
    

  }


  const getFinancesByDateInterval = async (token: string, startDate: string, endDate: string) => {
  try {
    const response = await axios.get(`${API_URL}/finances/date-interval`, {
      params: {
        startDate,
        endDate,
      },
      headers: {
        Authorization: `Bearer: ${token}`,
      }
    });
    console.log('Finances data:', response.data);
    return response.data; // Handle the response data as needed
  } catch (error: any) {
    if (error.response) {
      console.error('Error status:', error.response.status); // Access the status code
      console.error('Error data:', error.response.data); // Access the response data
      console.error('Error headers:', error.response.headers); // Access the response headers
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error message:', error.message);
    }
  }
};``
  return { monthlyTrendData };
};


// monthlyTrendDate Object looks like this: 
// {
//   "totalMonthlyExpenses": 2500,
//   "totalMonthlyRevenues": 3000,
//   "expenseCategories": [
//     {
//       "category": "Groceries",
//       "total": 600,
//       "percentage": "24.00"
//     },
//     {
//       "category": "Rent",
//       "total": 1000,
//       "percentage": "40.00"
//     },
//     {
//       "category": "Utilities",
//       "total": 300,
//       "percentage": "12.00"
//     },
//     {
//       "category": "Entertainment",
//       "total": 400,
//       "percentage": "16.00"
//     },
//     {
//       "category": "Transportation",
//       "total": 200,
//       "percentage": "8.00"
//     }
//   ],
//   "revenueCategories": [
//     {
//       "category": "Salary",
//       "total": 2500,
//       "percentage": "83.33"
//     },
//     {
//       "category": "Freelance",
//       "total": 400,
//       "percentage": "13.33"
//     },
//     {
//       "category": "Interest",
//       "total": 100,
//       "percentage": "3.33"
//     }
//   ]
// }


export const deleteCrop = (cropId: string, token: string) => {
  axios
    .delete(API_URL + `/crops/${cropId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      router.back();
      Alert.alert("Crop deleted!");
    })
    .catch((e) => Alert.alert("Unable to delete crop"));
};

export const addCrop = (
  cropType: string,
  address: string,
  plantedDate: string,
  token: string
) => {
  axios
    .post(
      API_URL + `/crops/add`,
      { cropType, address, plantedDate },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    .then((res) => {
      router.back();
      Alert.alert("Crop added!");
    })
    .catch((e) => Alert.alert("Unable to add crop"));
  // TODO: refetch on add
};

// financial data functions
export const useFinancialData = () => {
  const { authState } = useAuth();

  const [income, setIncome] = useState<any>({});
  const [expense, setExpense] = useState<any>({});

  useEffect(() => {
    fetchData(authState?.token || "")("/finances/?type=revenue", setIncome);
    fetchData(authState?.token || "")("/finances/?type=expense", setExpense);
  }, [authState]);

  return { income, expense };
};

export const useProductTrends = (): ProductTrend[] | null => {
  const { authState } = useAuth();
  const [productTrends, setProductTrends] = useState<ProductTrend[] | null>(
    null
  );

  useEffect(() => {
    if (authState?.token) {
      fetchData(authState.token)("/finances/getTrends", (res: any) => {
        // Assuming the data is in the format that you expect
        setProductTrends(res?.result);
      });
    }
  }, [authState?.token]);

  return productTrends;
};

export const addFinancePoint = (
  financeDate: string,
  name: string,
  financeType: string,
  category: string,
  amount: number, 
  token: string,
) => {
  axios
    .post(
      API_URL + `/finances/addFinancePoint`,
      {
        financeDate,
        name,
        financeType,
        category, 
        amount,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
    .then((res) => {
      console.log(res);
      Alert.alert(`${res}`)
      router.back();
      if (financeType === 'revenue') {
        Alert.alert("Revenue added!");
      } else {
        Alert.alert("Expense added!");
      }
    })
    .catch((e) => {
      if (e.response) {
        // Server responded with a status other than 200 range
        Alert.alert(`Error: ${e.response.data.message || e.response.statusText}`);
      } else if (e.request) {
        // Request was made but no response received
        Alert.alert("Error: No response received from server.");
      } else {
        // Something else happened while setting up the request
        console.log(e)
      }
    });
  // TODO: refetch on add
};

export const useWeatherData = (trigger: number, lat?: number, lon?: number) => {
  const [weatherData, setWeatherData] = useState<any>(null);
  const { authState } = useAuth();

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const response = await axios.get(`${API_URL}/weather`, {
          params: { lat, lon },
          headers: {
            'Authorization': `Bearer ${authState?.token}`
          }
        });
        console.log(response.data)
        setWeatherData(response.data);
      } catch (err) {
        if (axios.isAxiosError(err) && err.response) {
          console.log(err.response.data.error)
        } else {
          console.log('An unexpected error occurred')
        }
        setWeatherData(null);
      }
    };
    fetchWeatherData();
  }, [lat, lon, authState]);

  return { weatherData };
};

//{"data": {"current": {"clouds": 99, "dew_point": 295.21, "dt": 1715700541, "feels_like": 299.44, "humidity": 81, "pressure": 1011, "sunrise": 1715685443, "sunset": 1715729064, "temp": 298.71, "uvi": 6.77, "visibility": 10000, "weather": [ Array], "wind_deg": 208, "wind_gust": 6.37, "wind_speed": 6.26}, "daily": [[Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object]], "hourly": [[Objec], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object], [Object]], "lat": 0, "lon": -81.1168, "timezone": "Etc/GMT+5", "timezone_offset": -18000}}
// potential weather conditions -- weatherData.data.current.weather.main