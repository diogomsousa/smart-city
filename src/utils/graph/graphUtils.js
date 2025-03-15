import { fetchSolarPanelEnergyPred } from '../../services/solarPanels';

export const haversineDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in km
    const toRadians = (degrees) => degrees * (Math.PI / 180);
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};


export const getLinkColor = (relatedExperiences) => {
    const positiveFeedbacks = relatedExperiences.filter(exp => exp.feedback === true).length;
    const negativeFeedbacks = relatedExperiences.filter(exp => exp.feedback === false).length;

    if (positiveFeedbacks > negativeFeedbacks) {
        return 'green';
    } else if (negativeFeedbacks > positiveFeedbacks) {
        return 'red';
    }
    return '#999'; // Default color
};


export const predictSolarEnergy = (currentTime, sunriseTime, sunsetTime) => {
    const sunrise = new Date(`1970-01-01T${sunriseTime}:00`).getTime();
    const sunset = new Date(`1970-01-01T${sunsetTime}:00`).getTime();
    const noon = sunrise + (sunset - sunrise) / 2; // Midday
    const current = new Date(`1970-01-01T${currentTime}:00`).getTime();

    if (current < sunrise || current > sunset) {
        return 0; // Before sunrise or after sunset
    } else if (current <= noon) {
        return Math.round(((current - sunrise) / (noon - sunrise)) * 100);
    } else {
        return Math.round(((sunset - current) / (sunset - noon)) * 100);
    }
};

export const fetchSolarEnergyData = async (solarPanels, latestRequest) => {
    const currentTime = new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
    });

    let updatedSolarPanelEnergy = [];

    for (const element of solarPanels) {
        try {
            const solarPanelEnergyData = await fetchSolarPanelEnergyPred(element.latitude, element.longitude);

            const sunriseTime = new Date(solarPanelEnergyData.sys.sunrise * 1000).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
            });

            const sunsetTime = new Date(solarPanelEnergyData.sys.sunset * 1000).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
            });

            const energyPercentage = predictSolarEnergy(
                latestRequest
                    ? new Date(latestRequest.requestTime).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
                    : currentTime,
                sunriseTime,
                sunsetTime
            );

            updatedSolarPanelEnergy.push({ id: element.id, energyPercentage });

        } catch (error) {
            console.error(`❌ Error fetching energy data for solar panel ${element.id}:`, error);
        }
    }

    return updatedSolarPanelEnergy;
};

