import React, { useState, useEffect } from 'react';
import Icon from './Icon';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import OfflineNotification from './OfflineNotification';
import { generateTextOnlyContent } from '../services/geminiService';

interface WeatherPageProps {
    showModal: (title: string, text: string) => void;
}

// This VAPID key would normally come from your backend server.
// It's used to secure push notifications. This is a dummy key for demonstration.
const VAPID_PUBLIC_KEY = 'BNo5YgA_wRkY-Plr6e-I_dH5aJ0I-sPj5zZ3a3gG8fH9d_lJ4kS6f6sD9jX1wE0R2cT3kY8X7uB6N4tS_kH4jZc';

// Helper function to convert the VAPID key for the push manager
const urlBase64ToUint8Array = (base64String: string) => {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
        .replace(/\-/g, '+')
        .replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
};

// New helper function to interpret WMO weather codes
const getWeatherInfo = (code: number, isDay: number = 1): { icon: string; description: string } => {
    switch (code) {
        case 0: return { icon: isDay ? 'sun' : 'moon', description: 'Clear sky' };
        case 1: return { icon: isDay ? 'cloud-sun' : 'cloud-moon', description: 'Mainly clear' };
        case 2: return { icon: 'cloud', description: 'Partly cloudy' };
        case 3: return { icon: 'cloudy', description: 'Overcast' };
        case 45: case 48: return { icon: 'cloud-fog', description: 'Fog' };
        case 51: case 53: case 55: return { icon: 'cloud-drizzle', description: 'Drizzle' };
        case 56: case 57: return { icon: 'cloud-drizzle', description: 'Freezing Drizzle' };
        case 61: case 63: case 65: return { icon: 'cloud-rain', description: 'Rain' };
        case 66: case 67: return { icon: 'cloud-rain', description: 'Freezing Rain' };
        case 71: case 73: case 75: return { icon: 'cloud-snow', description: 'Snowfall' };
        case 77: return { icon: 'cloud-snow', description: 'Snow grains' };
        case 80: case 81: case 82: return { icon: 'cloud-hail', description: 'Rain showers' };
        case 85: case 86: return { icon: 'cloud-snow', description: 'Snow showers' };
        case 95: return { icon: 'cloud-lightning', description: 'Thunderstorm' };
        case 96: case 99: return { icon: 'cloud-lightning', description: 'Thunderstorm with hail' };
        default: return { icon: 'sun', description: 'Clear' };
    }
};

const WeatherPage: React.FC<WeatherPageProps> = ({ showModal }) => {
    const isOnline = useOnlineStatus();
    const [loading, setLoading] = useState(true);
    const [weatherData, setWeatherData] = useState<any>(null);
    const [location, setLocation] = useState<{ lat: number, lon: number } | null>(null);
    const [pageError, setPageError] = useState<string | null>(null);
    const [locationName, setLocationName] = useState('...');
    
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isSubscriptionLoading, setIsSubscriptionLoading] = useState(true);
    const notificationsSupported = 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;
    
    const [pestAlert, setPestAlert] = useState<{ title: string; message: string } | null>(null);
    const [isAlertLoading, setIsAlertLoading] = useState(true);


    useEffect(() => {
        // Check for existing subscription on component mount
        if (notificationsSupported) {
            navigator.serviceWorker.ready.then(registration => {
                registration.pushManager.getSubscription().then(subscription => {
                    setIsSubscribed(!!subscription);
                    setIsSubscriptionLoading(false);
                });
            });
        } else {
            setIsSubscriptionLoading(false);
        }
    }, [notificationsSupported]);

    // 1. Get user's location
    useEffect(() => {
        if (!isOnline) {
            setPageError("Geolocation is unavailable offline.");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                });
                setLocationName("Your Location");
            },
            (error) => {
                console.error("Geolocation error:", error);
                setPageError("Could not get location. Showing default.");
                // Fallback to Harare, Zimbabwe
                setLocation({ lat: -17.8252, lon: 31.0335 });
                setLocationName("Harare");
            }
        );
    }, [isOnline]);

    // 2. Fetch weather data when location is available
    useEffect(() => {
        if (!location || !isOnline) {
            return;
        }

        const fetchWeather = async () => {
            setLoading(true);
            try {
                const { lat, lon } = location;
                const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,is_day,weather_code,rain&daily=weather_code,temperature_2m_max,temperature_2m_min,rain_sum&timezone=auto`;
                
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error('Failed to fetch weather data');
                }
                const data = await response.json();

                // Transform daily data for easier rendering
                const transformedForecast = data.daily.time.map((time: string, index: number) => ({
                    time,
                    weather_code: data.daily.weather_code[index],
                    temp_max: data.daily.temperature_2m_max[index],
                    temp_min: data.daily.temperature_2m_min[index],
                    rain_sum: data.daily.rain_sum[index],
                }));

                setWeatherData({ current: data.current, forecast: transformedForecast });
            } catch (error) {
                console.error("Weather API error:", error);
                setPageError("Could not load weather data.");
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();

    }, [location, isOnline]);
    
    // 3. Generate dynamic pest alert when weather data is available
    useEffect(() => {
        const generateAlert = async () => {
            if (!weatherData || !isOnline) {
                setIsAlertLoading(false);
                return;
            }

            setIsAlertLoading(true);
            try {
                const prompt = `You are a helpful agricultural assistant for farmers in Zimbabwe. Based on the following weather data, provide a concise and relevant pest or disease alert. The alert should be actionable.

Current Conditions:
- Temperature: ${weatherData.current.temperature_2m}°C
- Feels Like: ${weatherData.current.apparent_temperature}°C
- Rain: ${weatherData.current.rain}mm

Forecast for the next 2 days:
- Today: Max Temp ${weatherData.forecast[0].temp_max}°C, Min Temp ${weatherData.forecast[0].temp_min}°C, Rain ${weatherData.forecast[0].rain_sum}mm
- Tomorrow: Max Temp ${weatherData.forecast[1].temp_max}°C, Min Temp ${weatherData.forecast[1].temp_min}°C, Rain ${weatherData.forecast[1].rain_sum}mm

Format your response *exactly* as follows, with no extra text or markdown:
Title: [Your alert title]
Message: [Your alert message, one or two sentences long]`;
                
                const responseText = await generateTextOnlyContent(prompt);

                const titleMatch = responseText.match(/Title: (.*)/);
                const messageMatch = responseText.match(/Message: (.*)/);

                if (titleMatch && messageMatch) {
                    setPestAlert({ title: titleMatch[1].trim(), message: messageMatch[1].trim() });
                } else {
                    setPestAlert({ title: "General Alert", message: responseText.trim() });
                }

            } catch (error) {
                console.error("Failed to generate pest alert:", error);
                setPestAlert({ title: "Weather Update", message: "Monitor crops closely based on the current forecast." });
            } finally {
                setIsAlertLoading(false);
            }
        };

        generateAlert();
    }, [weatherData, isOnline]);
    
    // 4. Update header location name
    useEffect(() => {
        const locationNameEl = document.getElementById('location-name');
        if (locationNameEl) {
            locationNameEl.textContent = locationName;
        }
    }, [locationName]);

    const handleSubscriptionToggle = async () => {
        if (!notificationsSupported) {
            showModal('Notifications Not Supported', 'Your browser does not support push notifications.');
            return;
        }

        setIsSubscriptionLoading(true);

        if (isSubscribed) {
            // Unsubscribe logic
            try {
                const registration = await navigator.serviceWorker.ready;
                const subscription = await registration.pushManager.getSubscription();
                if (subscription) {
                    await subscription.unsubscribe();
                }
                setIsSubscribed(false);
            } catch (error) {
                console.error('Error unsubscribing', error);
                showModal('Unsubscription Failed', 'Could not disable notifications. Please try again.');
            } finally {
                setIsSubscriptionLoading(false);
            }
        } else {
            // Subscribe logic
            try {
                const permission = await Notification.requestPermission();
                if (permission !== 'granted') {
                    showModal('Permission Denied', 'You have blocked notifications. To enable them, please update your browser settings for this site.');
                    setIsSubscriptionLoading(false);
                    return;
                }

                const registration = await navigator.serviceWorker.ready;
                const subscription = await registration.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
                });
                
                console.log('User is subscribed:', subscription);
                showModal('Subscription Successful!', 'You will now receive weather alerts. You can test this using browser developer tools.');
                setIsSubscribed(true);
            } catch (error) {
                console.error('Error subscribing', error);
                showModal('Subscription Failed', 'Could not enable notifications. Please try again.');
            } finally {
                setIsSubscriptionLoading(false);
            }
        }
    };

    if (!isOnline && !weatherData) {
        return <OfflineNotification message="Weather forecasts cannot be loaded while you are offline." />;
    }

    if (loading) {
        return <div className="text-center text-slate-500"><p>Fetching latest weather data...</p></div>;
    }
    
    if (!weatherData) {
        return (
             <div className="text-center text-slate-500">
                <p>{pageError || "Could not load weather data. Please try again later."}</p>
             </div>
        );
    }
    
    const currentInfo = getWeatherInfo(weatherData.current.weather_code, weatherData.current.is_day);

    return (
        <div className="space-y-6">
            {/* Dynamic Pest Alert */}
            {isAlertLoading ? (
                <div className="bg-yellow-100 p-4 rounded-lg animate-pulse">
                    <div className="h-4 bg-yellow-300 rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-yellow-200 rounded w-full"></div>
                </div>
            ) : pestAlert ? (
                <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-lg" role="alert">
                    <p className="font-bold">{pestAlert.title}</p>
                    <p className="text-sm">{pestAlert.message}</p>
                </div>
            ) : null}

            {/* Current Weather */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl p-6 text-center shadow-lg">
                <p className="text-lg opacity-80">Now in {locationName}</p>
                <div className="flex items-center justify-center my-2">
                    <Icon name={currentInfo.icon} className="w-24 h-24" />
                    <span className="text-7xl font-bold">{Math.round(weatherData.current.temperature_2m)}°C</span>
                </div>
                <p className="font-semibold text-xl opacity-90">{currentInfo.description}</p>
                <p className="text-sm mt-1 opacity-80">Feels like: {Math.round(weatherData.current.apparent_temperature)}°C | Rain: {weatherData.current.rain}mm</p>
            </div>

            {/* 5-Day Forecast */}
            <div>
                <h2 className="text-lg font-semibold text-slate-700 mb-3">Upcoming Forecast</h2>
                <div className="flex space-x-3 overflow-x-auto pb-2 forecast-container">
                    {weatherData.forecast.slice(0, 5).map((item: any, index: number) => {
                        // Set time to noon UTC to avoid timezone issues when getting day of the week
                        const date = new Date(item.time + 'T12:00:00Z');
                        const day = index === 0 ? 'Today' : date.toLocaleString('en-US', { weekday: 'short' });
                        const dayInfo = getWeatherInfo(item.weather_code);
                        return (
                            <div key={index} className="flex-shrink-0 w-24 text-center bg-white p-3 rounded-xl border border-slate-200">
                                <p className="font-semibold text-slate-700">{day}</p>
                                <div className="w-12 h-12 mx-auto flex items-center justify-center">
                                    <Icon name={dayInfo.icon} className="w-10 h-10 text-slate-600" />
                                </div>
                                <p className="text-sm text-slate-600">{Math.round(item.temp_max)}° / {Math.round(item.temp_min)}°</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Push Notifications */}
            <div className="bg-white p-4 rounded-xl text-center border border-slate-200">
                <h3 className="font-semibold text-slate-700">Weather Alerts</h3>
                <p className="text-sm text-slate-500 mb-3">Get notified of important weather changes.</p>
                <button 
                    onClick={handleSubscriptionToggle} 
                    className={`px-5 py-2 rounded-lg font-medium text-sm w-48 h-10 flex items-center justify-center mx-auto ${
                        isSubscribed 
                        ? 'bg-red-600 text-white hover:bg-red-700' 
                        : 'bg-green-600 text-white hover:bg-green-700'
                    } disabled:bg-slate-400`}
                    disabled={!notificationsSupported || isSubscriptionLoading}
                >
                    {isSubscriptionLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        isSubscribed ? 'Disable Weather Alerts' : 'Enable Weather Alerts'
                    )}
                </button>
                 {!notificationsSupported && <p className="text-xs text-slate-400 mt-2">Your browser does not support this feature.</p>}
            </div>
        </div>
    );
};

export default WeatherPage;