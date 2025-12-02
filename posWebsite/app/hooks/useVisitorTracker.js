// hooks/useVisitorTracker.js
import { useState, useEffect, useRef, useCallback } from 'react';

export const useVisitorTracker = () => {
  const [visitorId, setVisitorId] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [isTracked, setIsTracked] = useState(false);
  
  // Use refs for IDs so they're available immediately
  const visitorIdRef = useRef('');
  const sessionIdRef = useRef('');
  
  // Enhanced tracking refs
  const pageLoadTimeRef = useRef(new Date());
  const lastActivityRef = useRef(new Date());
  const scrollDepthRef = useRef(0);
  const clickCountRef = useRef(0);
  const activityTimeoutRef = useRef(null);
  const isInitializedRef = useRef(false);
  const hasTrackedInitialVisitRef = useRef(false);
  
  const scrollBehaviorRef = useRef({
    maxScrollDepth: 0,
    minScrollDepth: 0,
    scrollDirection: 'none',
    lastScrollPosition: 0,
    scrollEvents: 0,
    timeSpentAtTop: 0,
    timeSpentAtBottom: 0,
    sectionsViewed: new Set()
  });

  // Generate unique IDs
  const generateId = useCallback(() => {
    return 'visitor_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
  }, []);

  const generateSessionId = useCallback(() => {
    return 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
  }, []);

  const detectDeviceInfo = useCallback(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    
    let deviceType = 'desktop';
    if (/mobile|android|iphone|ipod/.test(userAgent)) deviceType = 'mobile';
    else if (/tablet|ipad/.test(userAgent)) deviceType = 'tablet';
    
    let osName = 'Unknown';
    if (userAgent.includes('windows')) osName = 'Windows';
    else if (userAgent.includes('mac')) osName = 'macOS';
    else if (userAgent.includes('linux')) osName = 'Linux';
    else if (userAgent.includes('android')) osName = 'Android';
    else if (userAgent.includes('ios') || userAgent.includes('iphone')) osName = 'iOS';
    
    let browserName = 'Unknown';
    if (userAgent.includes('chrome')) browserName = 'Chrome';
    else if (userAgent.includes('firefox')) browserName = 'Firefox';
    else if (userAgent.includes('safari')) browserName = 'Safari';
    else if (userAgent.includes('edge')) browserName = 'Edge';
    
    return {
      deviceType,
      osName,
      browserName,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      screenWidth: window.screen.width,
      screenHeight: window.screen.height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      connectionType: navigator.connection?.effectiveType || 'unknown',
      platform: navigator.platform,
      userAgent: navigator.userAgent.substring(0, 100)
    };
  }, []);

  // Get user location (simplified without fetch)
  const getUserLocation = useCallback(() => {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    let country = 'Unknown';
    let city = 'Unknown';
    
    if (timezone.includes('Asia/Kolkata') || timezone.includes('India')) {
      country = 'India';
      city = 'Indian User';
    } else if (timezone.includes('America')) {
      country = 'United States';
    } else if (timezone.includes('Europe')) {
      country = 'Europe';
    } else if (timezone.includes('Australia')) {
      country = 'Australia';
    }
    
    return { city, state: '', country };
  }, []);

  // Enhanced scroll tracking with throttling
  const trackEnhancedScroll = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    if (docHeight <= 0) return;

    const scrollPercent = Math.round((scrollTop / docHeight) * 100);
    const behavior = scrollBehaviorRef.current;

    // Track max scroll depth
    if (scrollPercent > behavior.maxScrollDepth) {
      behavior.maxScrollDepth = scrollPercent;
    }

    // Track min scroll depth
    if (scrollPercent < behavior.minScrollDepth || behavior.minScrollDepth === 0) {
      behavior.minScrollDepth = scrollPercent;
    }

    // Track scroll direction
    if (scrollTop > behavior.lastScrollPosition) {
      behavior.scrollDirection = 'down';
    } else if (scrollTop < behavior.lastScrollPosition) {
      behavior.scrollDirection = 'up';
    }
    behavior.lastScrollPosition = scrollTop;

    // Track scroll events
    behavior.scrollEvents += 1;

    // Track time spent at top/bottom
    if (scrollPercent <= 10) {
      behavior.timeSpentAtTop += 1;
    } else if (scrollPercent >= 90) {
      behavior.timeSpentAtBottom += 1;
    }

    // Update main scroll depth
    if (scrollPercent > scrollDepthRef.current) {
      scrollDepthRef.current = scrollPercent;
    }
  }, []);

  // Save visitor data to localStorage with deduplication
  const saveVisitorData = useCallback((type, data) => {
    try {
      const allData = JSON.parse(localStorage.getItem('visitorAnalytics') || '[]');
      
      const entry = {
        type,
        data,
        timestamp: new Date().toISOString(),
        visitorId: visitorIdRef.current,
        sessionId: sessionIdRef.current
      };
      
      allData.push(entry);
      
      // Keep only last 100 entries
      if (allData.length > 100) {
        allData.splice(0, allData.length - 100);
      }
      
      localStorage.setItem('visitorAnalytics', JSON.stringify(allData));
      
      // Throttle console logs - only log unique types
      if (process.env.NODE_ENV === 'development') {
        const now = Date.now();
        const lastLogKey = `lastLog_${type}`;
        const lastLogTime = localStorage.getItem(lastLogKey);
        
        // Only log each type once per 10 seconds
        if (!lastLogTime || (now - parseInt(lastLogTime)) > 10000) {
          console.log(`📊 Visitor ${type} saved:`, entry);
          localStorage.setItem(lastLogKey, now.toString());
        }
      }
      
      return true;
    } catch (error) {
      console.error('Failed to save visitor data:', error);
      return false;
    }
  }, []);

  // Get all tracked data from localStorage
  const getTrackedData = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem('visitorAnalytics') || '[]');
    } catch (error) {
      console.error('Failed to get tracked data:', error);
      return [];
    }
  }, []);

  // Clear tracked data
  const clearTrackedData = useCallback(() => {
    localStorage.removeItem('visitorAnalytics');
    console.log('📊 Visitor data cleared');
  }, []);

  // Track visitor with deduplication
  const trackVisitor = useCallback((additionalData = {}) => {
    if (!visitorIdRef.current || !sessionIdRef.current) {
      console.log('Tracker not initialized yet');
      return { success: false, error: 'Tracker not initialized' };
    }
    
    try {
      // Create a unique key for this tracking attempt
      const trackingKey = `track_${visitorIdRef.current}_${JSON.stringify(additionalData)}`;
      const lastTrackTime = localStorage.getItem(trackingKey);
      const now = Date.now();
      
      // Prevent tracking the same data within 30 seconds
      if (lastTrackTime && (now - parseInt(lastTrackTime)) < 30000) {
        return { success: false, error: 'Duplicate tracking prevented' };
      }
      
      localStorage.setItem(trackingKey, now.toString());
      
      const deviceInfo = detectDeviceInfo();
      const location = getUserLocation();
      const totalTimeSpent = Math.floor((new Date() - pageLoadTimeRef.current) / 1000);
      const scrollAnalytics = scrollBehaviorRef.current;
      
      const visitorData = {
        visitorId: visitorIdRef.current,
        sessionId: sessionIdRef.current,
        pageUrl: window.location.href,
        referrer: document.referrer,
        pageOpenTime: pageLoadTimeRef.current.toISOString(),
        lastActivityTime: lastActivityRef.current.toISOString(),
        totalTimeSpentSeconds: totalTimeSpent,
        scrollDepthPercentage: scrollDepthRef.current,
        maxScrollDepth: scrollAnalytics.maxScrollDepth,
        minScrollDepth: scrollAnalytics.minScrollDepth,
        scrollDirection: scrollAnalytics.scrollDirection,
        scrollEvents: scrollAnalytics.scrollEvents,
        timeSpentAtTop: scrollAnalytics.timeSpentAtTop,
        timeSpentAtBottom: scrollAnalytics.timeSpentAtBottom,
        sectionsViewed: scrollAnalytics.sectionsViewed.size,
        totalClicks: clickCountRef.current,
        ...deviceInfo,
        ...location,
        ...additionalData
      };
      
      // Save to localStorage
      saveVisitorData('page_view', visitorData);
      setIsTracked(true);
      
      return { success: true, data: visitorData };
    } catch (error) {
      console.error('Failed to track visitor:', error);
      return { success: false, error: error.message };
    }
  }, [detectDeviceInfo, getUserLocation, saveVisitorData]);

  // Async version of trackVisitor
  const trackVisitorAsync = useCallback(async (additionalData = {}) => {
    return new Promise((resolve) => {
      const result = trackVisitor(additionalData);
      resolve(result);
    });
  }, [trackVisitor]);

  // Update visitor activity - with throttling
  const updateActivity = useCallback((activityData = {}) => {
    if (!visitorIdRef.current || !sessionIdRef.current) {
      return { success: false };
    }
    
    try {
      lastActivityRef.current = new Date();
      
      const activity = {
        visitorId: visitorIdRef.current,
        sessionId: sessionIdRef.current,
        lastActivityTime: lastActivityRef.current.toISOString(),
        scrollDepthPercentage: scrollDepthRef.current,
        totalClicks: clickCountRef.current,
        ...activityData
      };

      // Save to localStorage (throttled - only save every 5 seconds)
      const lastSave = localStorage.getItem('lastActivitySave');
      const now = Date.now();
      
      if (!lastSave || (now - parseInt(lastSave)) > 5000) {
        saveVisitorData('activity', activity);
        localStorage.setItem('lastActivitySave', now.toString());
      }
      
      return { success: true };
    } catch (error) {
      console.error('Failed to update activity:', error);
      return { success: false };
    }
  }, [saveVisitorData]);

  // Track exit
  const trackExit = useCallback((exitReason = 'navigation') => {
    if (!visitorIdRef.current || !sessionIdRef.current) {
      return { success: false };
    }
    
    try {
      const totalTimeSpent = Math.floor((new Date() - pageLoadTimeRef.current) / 1000);
      
      const exitData = {
        visitorId: visitorIdRef.current,
        sessionId: sessionIdRef.current,
        exitTime: new Date().toISOString(),
        exitUrl: window.location.href,
        exitReason,
        totalTimeSpentSeconds: totalTimeSpent,
        scrollDepthPercentage: scrollDepthRef.current,
        totalClicks: clickCountRef.current,
        lastActivityTime: lastActivityRef.current.toISOString()
      };
      
      // Save to localStorage
      saveVisitorData('exit', exitData);
      
      return { success: true };
    } catch (error) {
      console.error('Failed to track exit:', error);
      return { success: false };
    }
  }, [saveVisitorData]);

  // Track all clicks with debouncing
  const trackAllClicks = useCallback((event) => {
    clickCountRef.current += 1;
    lastActivityRef.current = new Date();
    
    if (activityTimeoutRef.current) {
      clearTimeout(activityTimeoutRef.current);
    }
    
    activityTimeoutRef.current = setTimeout(() => {
      updateActivity();
    }, 1000);
  }, [updateActivity]);

  // Track visibility change
  const handleVisibilityChange = useCallback(() => {
    if (document.hidden) {
      trackExit('tab_switch');
    } else {
      lastActivityRef.current = new Date();
      updateActivity();
    }
  }, [trackExit, updateActivity]);

  // Initialize tracker - called only once
  const initializeTracker = useCallback(() => {
    if (isInitializedRef.current) return;
    
    console.log('🔄 Initializing visitor tracker...');
    
    // Generate IDs
    const storedVisitorId = localStorage.getItem('visitorId');
    const newVisitorId = storedVisitorId || generateId();
    const newSessionId = generateSessionId();

    // Set refs immediately
    visitorIdRef.current = newVisitorId;
    sessionIdRef.current = newSessionId;
    
    // Set state (for React components)
    setVisitorId(newVisitorId);
    setSessionId(newSessionId);

    if (!storedVisitorId) {
      localStorage.setItem('visitorId', newVisitorId);
    }

    isInitializedRef.current = true;
    
    // Track initial page view only once
    if (!hasTrackedInitialVisitRef.current) {
      hasTrackedInitialVisitRef.current = true;
      
      // Use a debounce to ensure we only track once
      const trackInitialVisit = () => {
        console.log('🎯 Tracking initial visit...');
        trackVisitor({ 
          isReturningVisitor: !!storedVisitorId,
          pageSection: 'landing_page',
          visitorType: 'initial_visit'
        });
      };
      
      // Track after a short delay
      setTimeout(trackInitialVisit, 1000);
    }
  }, [generateId, generateSessionId, trackVisitor]);

  // Main useEffect - runs once
  useEffect(() => {
    console.log('🎬 useVisitorTracker mounted');
    initializeTracker();

    // Throttled scroll handler
    let scrollTimeout;
    const handleScroll = () => {
      trackEnhancedScroll();
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        updateActivity();
      }, 200);
    };

    // Activity tracking handlers
    let mousemoveTimeout;
    const handleMouseMove = () => {
      lastActivityRef.current = new Date();
      if (mousemoveTimeout) clearTimeout(mousemoveTimeout);
      mousemoveTimeout = setTimeout(() => {
        updateActivity();
      }, 500);
    };

    let keypressTimeout;
    const handleKeyPress = () => {
      lastActivityRef.current = new Date();
      if (keypressTimeout) clearTimeout(keypressTimeout);
      keypressTimeout = setTimeout(() => {
        updateActivity();
      }, 500);
    };

    let touchTimeout;
    const handleTouchStart = () => {
      lastActivityRef.current = new Date();
      if (touchTimeout) clearTimeout(touchTimeout);
      touchTimeout = setTimeout(() => {
        updateActivity();
      }, 500);
    };

    // Set up event listeners
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keypress', handleKeyPress);
    window.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('click', trackAllClicks);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Track beforeunload for exit
    const handleBeforeUnload = () => {
      trackExit('page_close');
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Track time spent periodically
    const timeInterval = setInterval(() => {
      updateActivity();
    }, 30000);

    // Cleanup
    return () => {
      console.log('🧹 useVisitorTracker cleanup');
      
      // Remove event listeners
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keypress', handleKeyPress);
      window.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('click', trackAllClicks);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      
      // Clear intervals and timeouts
      clearInterval(timeInterval);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      if (mousemoveTimeout) clearTimeout(mousemoveTimeout);
      if (keypressTimeout) clearTimeout(keypressTimeout);
      if (touchTimeout) clearTimeout(touchTimeout);
      if (activityTimeoutRef.current) clearTimeout(activityTimeoutRef.current);
      
      // Track exit on unmount
      trackExit('component_unmount');
    };
  }, [initializeTracker, trackEnhancedScroll, updateActivity, trackAllClicks, handleVisibilityChange, trackExit]);

  const trackButtonClick = useCallback((buttonName = 'unknown') => {
    clickCountRef.current += 1;
    updateActivity({ 
      buttonName,
      lastButtonClick: buttonName
    });
  }, [updateActivity]);

  const trackDownload = useCallback((userEmail = '', demoData = {}) => {
    try {
      const downloadData = {
        visitorId: visitorIdRef.current,
        sessionId: sessionIdRef.current,
        userEmail: userEmail || null,
        downloadTime: new Date().toISOString(),
        downloaded: true,
        ...demoData
      };

      // Save to localStorage
      saveVisitorData('download', downloadData);
      
      return { success: true };
    } catch (error) {
      console.error('Failed to track download:', error);
      return { success: false };
    }
  }, [saveVisitorData]);

  const getScrollAnalytics = useCallback(() => {
    return {
      maxScrollDepth: scrollBehaviorRef.current.maxScrollDepth,
      minScrollDepth: scrollBehaviorRef.current.minScrollDepth,
      scrollDirection: scrollBehaviorRef.current.scrollDirection,
      scrollEvents: scrollBehaviorRef.current.scrollEvents,
      timeSpentAtTop: scrollBehaviorRef.current.timeSpentAtTop,
      timeSpentAtBottom: scrollBehaviorRef.current.timeSpentAtBottom,
      sectionsViewed: scrollBehaviorRef.current.sectionsViewed.size,
      currentScrollDepth: scrollDepthRef.current
    };
  }, []);

  // Export data (for admin panel or debugging)
  const exportData = useCallback(() => {
    const data = getTrackedData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `visitor-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [getTrackedData]);

  return {
    visitorId,
    sessionId,
    isTracked,
    trackButtonClick,
    trackDownload,
    trackVisitor,
    trackVisitorAsync,
    updateActivity,
    trackExit,
    getScrollAnalytics,
    getTrackedData,
    clearTrackedData,
    exportData
  };
};