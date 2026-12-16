const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org";

interface GeocodeResult {
  latitude: number;
  longitude: number;
  displayName: string;
}

const cache = new Map<string, GeocodeResult>();

export async function geocodeAddress(
  address: string,
  city: string = "Lagos",
  country: string = "Nigeria"
): Promise<GeocodeResult | null> {
  const cacheKey = `${address}, ${city}, ${country}`.toLowerCase().trim();
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey)!;
  }

  try {
    const query = encodeURIComponent(`${address}, ${city}, ${country}`);
    const url = `${NOMINATIM_BASE_URL}/search?q=${query}&format=json&limit=1&addressdetails=1`;
    
    const response = await fetch(url, {
      headers: {
        "User-Agent": "DETTYCONNECT/1.0 (event discovery platform)",
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      console.warn(`[Geocoding] Nominatim returned ${response.status} for: ${cacheKey}`);
      return null;
    }

    const results = await response.json() as Array<{
      lat: string;
      lon: string;
      display_name: string;
    }>;

    if (results.length === 0) {
      console.warn(`[Geocoding] No results for: ${cacheKey}`);
      return null;
    }

    const result = results[0];
    if (!result) {
      return null;
    }
    const geocodeResult: GeocodeResult = {
      latitude: parseFloat(result.lat),
      longitude: parseFloat(result.lon),
      displayName: result.display_name,
    };

    cache.set(cacheKey, geocodeResult);
    return geocodeResult;
  } catch (error) {
    console.error(`[Geocoding] Error for ${cacheKey}:`, error);
    return null;
  }
}

export function getLagosCenter(): { latitude: number; longitude: number } {
  return { latitude: 6.5244, longitude: 3.3792 };
}

export async function geocodeEventLocation(
  venue: string,
  address: string,
  city: string
): Promise<{ latitude: string | null; longitude: string | null }> {
  const fullAddress = [address, venue].filter(Boolean).join(", ");
  
  if (!fullAddress.trim()) {
    const lagos = getLagosCenter();
    return { latitude: String(lagos.latitude), longitude: String(lagos.longitude) };
  }

  const result = await geocodeAddress(fullAddress, city);
  
  if (result) {
    return { latitude: String(result.latitude), longitude: String(result.longitude) };
  }

  const lagos = getLagosCenter();
  return { latitude: String(lagos.latitude), longitude: String(lagos.longitude) };
}