import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A hook for triggering actions (like infinite scroll) when an element hits the viewport.
 */
const useLazyLoad = (customCallback) => {
    const endPageRef = useRef(null);
    const [ isIntersecting, setIsIntersecting ] = useState(false);
    
    // Capturing the current ref value to ensure the cleanup function targets the right node
    const currentRef = endPageRef.current;

    const callbackFunction = useCallback((entries) => {
        // Grab the first entry since we're only observing one element
        const [ entry ] = entries;
        setIsIntersecting(entry.isIntersecting);

        // Only fire the callback when the element actually becomes visible
        if (entry.isIntersecting) customCallback();

    }, [customCallback])

    useEffect(() => {
        const observer = new IntersectionObserver(callbackFunction)
        
        // Start watching the DOM element if it exists
        if (currentRef) observer.observe(currentRef)

        return () => {
            // Disconnect the observer when the component unmounts to prevent memory leaks
            if(currentRef) observer.unobserve(currentRef)
        }
    }, [currentRef, callbackFunction])

    // Returns the ref to attach to your target and the visibility status
    return [endPageRef, isIntersecting];
}

export default useLazyLoad;