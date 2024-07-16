// import {MAPS_API_KEY} from '@env';

let MAPS_API_KEY = "21093812093712asdf"
interface Location {
  city: string;
  state: string;
}
  
async function getCityAndState(latitude: number, longitude: number): Promise<Location | null> {
  // Validate latitude and longitude
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    console.error('Invalid latitude or longitude values.');
    return null;
  }

  // locations currently hardcoded, find a fix

  const apiKey: string = MAPS_API_KEY; // Replace with your Google Maps API key
  const url: string = `https://maps.googleapis.com/maps/api/geocode/json?latlng=42.98628365499672,-81.2376353102299&key=${apiKey}`;

  console.log(url);

  // 42.98628365499672, -81.2376353102299

  try {
    const response: Response = await fetch(url);
    const data: any = await response.json();

    if (data.status === 'OK') {
      let city: string = '', state: string = '';
      for (const component of data.results[0].address_components) {
        if (component.types.includes('locality')) {
          city = component.long_name;
        } else if (component.types.includes('administrative_area_level_1')) {
          state = component.long_name;
        }
      }
      if (city && state) {
        return { city, state };
      } else {
        console.error('City or state could not be determined from the response.');
        return null;
      }
    } else if (data.status === 'ZERO_RESULTS') {
      console.log('No results found for the given latitude and longitude.');
      return null;
    } else if (data.status === 'OVER_QUERY_LIMIT') {
      console.error('Query limit exceeded for the Google Maps Geocoding API.');
      return null;
    } else {
      console.error(`Geocoding API error: ${data.status}`);
      return null;
    }
  } catch (error) {
    console.error('Failed to fetch location:', error);
    return null;
  }
}
  
export { getCityAndState }; 