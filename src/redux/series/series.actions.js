/*
 * Declarations for:
 *      async calls to upstream server to fetch different type of series, and
 *      request/response format
 */
import axios from '../../axiosInstance';
import { seriesActionTypes } from './series.types';

// Netflix
/*
 * javascript type for series request
 */
export const fetchNetflixSeriesRequest = () => ({
    type: seriesActionTypes.FETCH_NETFLIX_SERIES_REQUEST
})

/*
 * javascript type for series success response
 */
export const fetchNetflixSeriesSuccess = (netflixSeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_NETFLIX_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_NETFLIX_SERIES_SUCCESS,
    payload: netflixSeries
})

/*
 * javascript type for series failure response
 */
export const fetchNetflixSeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_NETFLIX_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get serires from fetchUrl with/without pagination
 */
export const fetchNetflixSeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchNetflixSeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const netflixSeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchNetflixSeriesSuccess(netflixSeries, isPage));
                } else dispatch(fetchNetflixSeriesSuccess(netflixSeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchNetflixSeriesFailure(errorMessage));
            })
    }
}


// Action & Adventure
/*
 * javascript type for action series request
 */
export const fetchActionAdventureSeriesRequest = () => ({
    type: seriesActionTypes.FETCH_ACTIONADVENTURE_SERIES_REQUEST
})

/*
 * javascript type for action series success response
 */
export const fetchActionAdventureSeriesSuccess = (actionAdventureSeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_ACTIONADVENTURE_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_ACTIONADVENTURE_SERIES_SUCCESS,
    payload: actionAdventureSeries
})

/*
 * javascript type for action series failure response
 */
export const fetchActionAdventureSeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_ACTIONADVENTURE_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get action series from fetchUrl with/without pagination
 */
export const fetchActionAdventureSeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchActionAdventureSeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const actionAdventureSeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchActionAdventureSeriesSuccess(actionAdventureSeries, isPage));
                } else dispatch(fetchActionAdventureSeriesSuccess(actionAdventureSeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchActionAdventureSeriesFailure(errorMessage));
            })
    }
}


// SplashAnimation
/*
 * javascript type for animation series request
 */
export const fetchAnimationSeriesRequest = () => ({
    type: seriesActionTypes.FETCH_ANIMATION_SERIES_REQUEST
})

/*
 * javascript type for animation series success response
 */
export const fetchAnimationSeriesSuccess = (animationSeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_ANIMATION_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_ANIMATION_SERIES_SUCCESS,
    payload: animationSeries
})

/*
 * javascript type for animation series failure response
 */
export const fetchAnimationSeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_ANIMATION_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get animation series from fetchUrl with/without pagination
 */
export const fetchAnimationSeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchAnimationSeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const animationSeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchAnimationSeriesSuccess(animationSeries, isPage));
                } else dispatch(fetchAnimationSeriesSuccess(animationSeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchAnimationSeriesFailure(errorMessage));
            })
    }
}


// Comedy
/*
 * javascript type for comedy series request
 */
export const fetchComedySeriesRequest = () => ({
    type: seriesActionTypes.FETCH_COMEDY_SERIES_REQUEST
})

/*
 * javascript type for comedy series success response
 */
export const fetchComedySeriesSuccess = (comedySeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_COMEDY_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_COMEDY_SERIES_SUCCESS,
    payload: comedySeries
})

/*
 * javascript type for comedy failure response
 */
export const fetchComedySeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_COMEDY_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get comedy series from fetchUrl with/without pagination
 */
export const fetchComedySeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchComedySeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const comedySeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchComedySeriesSuccess(comedySeries, isPage));
                } else dispatch(fetchComedySeriesSuccess(comedySeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchComedySeriesFailure(errorMessage));
            })
    }
}


// Crime
/*
 * javascript type for crime series request
 */
export const fetchCrimeSeriesRequest = () => ({
    type: seriesActionTypes.FETCH_CRIME_SERIES_REQUEST
})

/*
 * javascript type for crime series success response
 */
export const fetchCrimeSeriesSuccess = (crimeSeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_CRIME_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_CRIME_SERIES_SUCCESS,
    payload: crimeSeries
})

/*
 * javascript type for crime failure response
 */
export const fetchCrimeSeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_CRIME_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get crime series from fetchUrl with/without pagination
 */
export const fetchCrimeSeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchCrimeSeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const crimeSeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchCrimeSeriesSuccess(crimeSeries, isPage));
                } else dispatch(fetchCrimeSeriesSuccess(crimeSeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchCrimeSeriesFailure(errorMessage));
            })
    }
}


// Documentary
/*
 * javascript type for documentary series request
 */
export const fetchDocumentarySeriesRequest = () => ({
    type: seriesActionTypes.FETCH_DOCUMENTARY_SERIES_REQUEST
})

/*
 * javascript type for documentary success response
 */
export const fetchDocumentarySeriesSuccess = (documentarySeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_DOCUMENTARY_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_DOCUMENTARY_SERIES_SUCCESS,
    payload: documentarySeries
})

/*
 * javascript type for documentary series failure response
 */
export const fetchDocumentarySeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_DOCUMENTARY_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get documentary series from fetchUrl with/without pagination
 */
export const fetchDocumentarySeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchDocumentarySeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const documentarySeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchDocumentarySeriesSuccess(documentarySeries, isPage));
                } else dispatch(fetchDocumentarySeriesSuccess(documentarySeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchDocumentarySeriesFailure(errorMessage));
            })
    }
}


// Family
/*
 * javascript type for family series request
 */
export const fetchFamilySeriesRequest = () => ({
    type: seriesActionTypes.FETCH_FAMILY_SERIES_REQUEST
})

/*
 * javascript type for family success response
 */
export const fetchFamilySeriesSuccess = (familySeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_FAMILY_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_FAMILY_SERIES_SUCCESS,
    payload: familySeries
})

/*
 * javascript type for family series failure response
 */
export const fetchFamilySeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_FAMILY_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get family series from fetchUrl with/without pagination
 */
export const fetchFamilySeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchFamilySeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const familySeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchFamilySeriesSuccess(familySeries, isPage));
                } else dispatch(fetchFamilySeriesSuccess(familySeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchFamilySeriesFailure(errorMessage));
            })
    }
}


// Kids
/*
 * javascript type for kids series request
 */
export const fetchKidsSeriesRequest = () => ({
    type: seriesActionTypes.FETCH_KIDS_SERIES_REQUEST
})

/*
 * javascript type for kids series success response
 */
export const fetchKidsSeriesSuccess = (kidsSeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_KIDS_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_KIDS_SERIES_SUCCESS,
    payload: kidsSeries
})

/*
 * javascript type for kids series failure response
 */
export const fetchKidsSeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_KIDS_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get kids series from fetchUrl with/without pagination
 */
export const fetchKidsSeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchKidsSeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const kidsSeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchKidsSeriesSuccess(kidsSeries, isPage));
                } else dispatch(fetchKidsSeriesSuccess(kidsSeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchKidsSeriesFailure(errorMessage));
            })
    }
}


// Sci Fi & Fantasy
/*
 * javascript type for sci/fi series request
 */
export const fetchSciFiFantasySeriesRequest = () => ({
    type: seriesActionTypes.FETCH_SCIFIFANTASY_SERIES_REQUEST
})

/*
 * javascript type for sci/fi series success response
 */
export const fetchSciFiFantasySeriesSuccess = (sciFiFantasySeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_SCIFIFANTASY_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_SCIFIFANTASY_SERIES_SUCCESS,
    payload: sciFiFantasySeries
})

/*
 * javascript type for sci/fi series failure response
 */
export const fetchSciFiFantasySeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_SCIFIFANTASY_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get sci/fi series from fetchUrl with/without pagination
 */
export const fetchSciFiFantasySeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchSciFiFantasySeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const sciFiFantasySeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchSciFiFantasySeriesSuccess(sciFiFantasySeries, isPage));
                } else dispatch(fetchSciFiFantasySeriesSuccess(sciFiFantasySeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchSciFiFantasySeriesFailure(errorMessage));
            })
    }
}


// Trending
/*
 * javascript type for trending series request
 */
export const fetchTrendingSeriesRequest = () => ({
    type: seriesActionTypes.FETCH_TRENDING_SERIES_REQUEST
})

/*
 * javascript type for trending series success response
 */
export const fetchTrendingSeriesSuccess = (trendingSeries, isPage) => ({
    type: isPage
        ? seriesActionTypes.FETCH_TRENDING_SERIES_SUCCESS
        : seriesActionTypes.LOAD_MORE_TRENDING_SERIES_SUCCESS,
    payload: trendingSeries
})

/*
 * javascript type for trending series failure response
 */
export const fetchTrendingSeriesFailure = errorMessage => ({
    type: seriesActionTypes.FETCH_TRENDING_SERIES_FAILURE,
    payload: errorMessage
})

/*
 * Asynchronously get trending series from fetchUrl with/without pagination
 */
export const fetchTrendingSeriesAsync = (fetchUrl, isPage) => {
    return dispatch => {
        dispatch(fetchTrendingSeriesRequest());
        axios.get(fetchUrl)
            .then(res => {
                const trendingSeries = res.data.results.map(el => ({
                    ...el,
                    isFavourite: false
                }));
                if (isPage) {
                    dispatch(fetchTrendingSeriesSuccess(trendingSeries, isPage));
                } else dispatch(fetchTrendingSeriesSuccess(trendingSeries));
            })
            .catch(error => {
                const errorMessage = error.message;
                dispatch(fetchTrendingSeriesFailure(errorMessage));
            })
    }
}
