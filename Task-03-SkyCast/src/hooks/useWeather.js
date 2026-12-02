import { useState, useEffect, useCallback } from "react";
import { getWeather } from "../services/weatherApi";

export default function useWeather(city) {
  const [result, setResult] = useState(null);
  const [requestVersion, setRequestVersion] = useState(0);

  const latitude = city?.latitude;
  const longitude = city?.longitude;

  const hasLocation =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude);

  const locationKey = hasLocation
    ? `${latitude},${longitude}`
    : null;

  const requestKey = locationKey
    ? `${locationKey}:${requestVersion}`
    : null;

  useEffect(() => {
    if (!hasLocation) return;

    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const data = await getWeather(
          latitude,
          longitude,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            data,
            error: null,
            updatedAt: new Date().toISOString(),
          });
        }
      } catch (error) {
        if (
          error.name === "AbortError" ||
          controller.signal.aborted
        ) {
          return;
        }

        setResult({
          key: requestKey,
          data: null,
          error:
            error.message ||
            "Something went wrong. Please try again.",
          updatedAt: null,
        });
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [
    latitude,
    longitude,
    hasLocation,
    requestKey,
  ]);

  const refreshWeather = useCallback(() => {
    setRequestVersion(
      (previousVersion) => previousVersion + 1
    );
  }, []);

  const currentResult =
    result?.key === requestKey ? result : null;

  return {
    weather: currentResult?.data || null,

    loading:
      hasLocation && currentResult === null,

    error: currentResult?.error || null,

    lastUpdated: currentResult?.updatedAt || null,

    refreshWeather,
  };
}