export const detectDeviceInfo = () => {
  const userAgent = navigator.userAgent.toLowerCase();

  let deviceType = 'desktop';
  if (/mobile|android|iphone|ipod/.test(userAgent)) deviceType = 'mobile';
  else if (/tablet|ipad/.test(userAgent)) deviceType = 'tablet';

  let osName = 'Unknown';
  if (userAgent.includes('linux')) osName = 'Linux';
  else if (userAgent.includes('mac')) osName = 'macOS';
  else if (userAgent.includes('windows')) osName = 'Windows';
  else if (userAgent.includes('android')) osName = 'Android';
  else if (userAgent.includes('ios') || userAgent.includes('iphone')) osName = 'iOS';

  let browserName = 'Unknown';

  if (userAgent.includes('edge') || userAgent.includes('edg')) browserName = 'Edge';
  else if (userAgent.includes('chrome')) browserName = 'Chrome';
  else if (userAgent.includes('firefox')) browserName = 'Firefox';
  else if (userAgent.includes('safari')) browserName = 'Safari';

  return {
    deviceType,
    osName,
    browserName,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
  };
};


export const getUserLocationFromIP = async () => {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();

    return {
      city: data.city || '',
      state: data.region || data.region_code || '',
      country: data.country_name || data.country_code || ''
    };
  } catch (error) {
    console.log('IP location failed, using timezone fallback...');

    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    let country = 'Unknown';
    let city = 'Unknown';

    if (timezone.includes('Asia/Kolkata')) {
      country = 'India';
      city = 'Unknown Indian City';
    }

    return { city, state: '', country };
  }
};
