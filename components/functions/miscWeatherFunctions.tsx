type UVCategory = 'Low' | 'Moderate' | 'High' | 'Very High' | 'Extreme';
type WeatherIconCategory = '01d' | '01n' | '02d' | '02n' | '03d' | '03n' | '04d' | '04n' | '09d' | '09n' | '10d' | '10n' | '11d' | '11n' | '13d' | '13n' | '50d' | '50n' | '1232n';
const WeatherIconCategoryArray = ['01d', '01n', '02d', '02n', '03d', '03n', '04d', '04n', '09d', '09n', '10d', '10n', '11d', '11n', '13d', '13n', '50d', '50n', '1232n']
const LongWeatherIconCategoryArray = ['Icon01day', 'Icon01night', 'Icon02day','Icon02night', 'Icon03day', 'Icon03night', 'Icon04day', 'Icon04night', 'Icon09day', 'Icon09night', 'Icon10day', 'Icon10night', 'Icon11day', 'Icon11night', 'Icon1232night', 'Icon13day', 'Icon13night', 'Icon50day', 'Icon50night']
 
import  WeatherForecastContainer from '../Weather/WeatherForecastContainer'

type Weather = {
  id: number;
  main: string;
  description: string;
  icon: string;
};

type DailyTemp = {
  day: number;
  min: number;
  max: number;
  night: number;
  eve: number;
  morn: number;
};

type DailyWeather = {
  dt: number;
  sunrise: number;
  sunset: number;
  moonrise: number;
  moonset: number;
  moon_phase: number;
  summary: string;
  temp: DailyTemp;
  feels_like: {
      day: number;
      night: number;
      eve: number;
      morn: number;
  };
  pressure: number;
  humidity: number;
  dew_point: number;
  wind_speed: number;
  wind_deg: number;
  wind_gust: number;
  weather: Weather[];
  clouds: number;
  pop: number;
  rain: number;
  uvi: number;
};

type HourlyForecast = {
  dt: number;
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
  dew_point: number;
  uvi: number;
  clouds: number;
  visibility: number;
  wind_speed: number;
  wind_deg: number;
  wind_gust: number;
  weather: Weather[];
  pop: number;
};

export const getUVCategory = (uvIndex: number): UVCategory => {
  if (uvIndex <= 2) {
    return 'Low';
  } else if (uvIndex <= 5) {
    return 'Moderate';
  } else if (uvIndex <= 7) {
    return 'High';
  } else if (uvIndex <= 10) {
    return 'Very High';
  } else {
    return 'Extreme';
  }
};

interface WeatherIcon {
  weatherString: string;
}

type Direction = 
  | 'N' | 'NNE' | 'NE' | 'ENE'
  | 'E' | 'ESE' | 'SE' | 'SSE'
  | 'S' | 'SSW' | 'SW' | 'WSW'
  | 'W' | 'WNW' | 'NW' | 'NNW'

async function getWeatherIcon(iconString: string): Promise<WeatherIcon | null> {
  if (LongWeatherIconCategoryArray.includes(iconString)) {
    const weatherString = '../../assets/images/openWeatherIcon/' + iconString + '.svg';
    return { weatherString }
  } else {
    console.error('Icon type does not exist');
    return null;
  }
}

export { getWeatherIcon };

export const getWindDirection = (degrees: string): Direction | null => {
  const degree = parseFloat(degrees);
  if (isNaN(degree) || degree < 0 || degree >= 360) {
    return null; // Invalid input
  }

  if (degree >= 348.75 || degree < 11.25) return 'N';
  if (degree >= 11.25 && degree < 33.75) return 'NNE';
  if (degree >= 33.75 && degree < 56.25) return 'NE';
  if (degree >= 56.25 && degree < 78.75) return 'ENE';
  if (degree >= 78.75 && degree < 101.25) return 'E';
  if (degree >= 101.25 && degree < 123.75) return 'ESE';
  if (degree >= 123.75 && degree < 146.25) return 'SE';
  if (degree >= 146.25 && degree < 168.75) return 'SSE';
  if (degree >= 168.75 && degree < 191.25) return 'S';
  if (degree >= 191.25 && degree < 213.75) return 'SSW';
  if (degree >= 213.75 && degree < 236.25) return 'SW';
  if (degree >= 236.25 && degree < 258.75) return 'WSW';
  if (degree >= 258.75 && degree < 281.25) return 'W';
  if (degree >= 281.25 && degree < 303.75) return 'WNW';
  if (degree >= 303.75 && degree < 326.25) return 'NW';
  if (degree >= 326.25 && degree < 348.75) return 'NNW';

  return null; // Fallback, though we should never reach here
};

const get24HourFormat = (unixTimestamp: number): string => {
  // Convert Unix timestamp to milliseconds
  const date = new Date(unixTimestamp * 1000);
  
  // Get the hours in 24-hour format
  const hours = date.getUTCHours();
  
  // Format the hour with leading zero if necessary
  const formattedHour = hours.toString().padStart(2, '0');
  
  return formattedHour;
}

export { get24HourFormat }

const convertIconName = (input: string): string => {
  if (input.length < 2) {
      throw new Error("Input must be at least 2 characters long");
  }
  
  const prefix = "Icon";
  const suffix = input.slice(-1) === 'd' ? 'day' : input.slice(-1) === 'n' ? 'night' : '';
  
  if (!suffix) {
      throw new Error("Input must end with 'd' or 'n'");
  }
  
  const body = input.slice(0, -1);
  return `${prefix}${body}${suffix}`;
};

const renderDailyForecast = (hourlyWeather: DailyWeather[]) => {
  return hourlyWeather.map((weatherData) => {
      const time = Number(get24HourFormat(weatherData.dt));
      let temp = weatherData.temp.day;
      temp = Math.round(temp) - 273;

      const icon = convertIconName(weatherData.weather[0].icon);

      return (
          <WeatherForecastContainer
              key={weatherData.dt}
              time={time}
              icon={icon}
              temp={temp}
          />
      );
  });
};

const renderHourlyForecast = (hourlyWeather: HourlyForecast[]) => {
  return hourlyWeather.map((weatherData) => {
      const time = Number(get24HourFormat(weatherData.dt));
      let temp = weatherData.temp;
      temp = Math.round(temp) - 273;
      
      const icon = convertIconName(weatherData.weather[0].icon);

      return (
          <WeatherForecastContainer
              key={weatherData.dt}
              time={time}
              icon={icon}
              temp={temp}
          />
      );
  });
};


export {renderDailyForecast, renderHourlyForecast}

const formatDateString = (dateString: string | undefined): string => {
  if (!dateString) {
    return 'Invalid date';
  }

  const date = new Date(dateString);

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul",
    "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const getOrdinalSuffix = (day: number): string => {
    if (day > 3 && day < 21) return 'th'; // special case for 11th-13th
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  };

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  return `${month} ${day}${getOrdinalSuffix(day)}, ${year}`;
};

export {formatDateString}