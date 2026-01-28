/**
 * This file contains Redux action creators and async thunks
 * responsible for fetching movie lists by category.
 *
 * Each category follows the same pattern:
 * - Request action: signals loading state
 * - Success action: stores fetched movies
 * - Failure action: stores error message
 * - Async thunk: performs the API request and dispatches actions
 *
 * The `isPage` flag determines whether fetched data should replace
 * the existing list (page navigation) or append to it ("load more").
 *
 * Movie results are normalized by adding an `isFavourite` field,
 * which is used only on the client side for UI state.
 */

import axios from "../../axiosInstance";
import { moviesActionTypes } from "./movies.types";

// Action
/**
 * Action movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchActionMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_ACTION_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchActionMoviesSuccess = (actionMovies, isPage) => ({
	type: isPage
		? moviesActionTypes.FETCH_ACTION_MOVIES_SUCCESS
		: moviesActionTypes.LOAD_MORE_ACTION_MOVIES_SUCCESS,
	payload: actionMovies,
});

// Stores the fetch error message in Redux state.
export const fetchActionMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_ACTION_MOVIES_FAILURE,
	payload: error,
});

// Fetches Action movies and dispatches request/success/failure actions.
export const fetchActionMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchActionMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const actionMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
				if (isPage) {
					dispatch(fetchActionMoviesSuccess(actionMovies, isPage));
				} else dispatch(fetchActionMoviesSuccess(actionMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchActionMoviesFailure(errorMessage));
			});
	};
};

// Adventure
/**
 * Adventure movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchAdventureMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_ADVENTURE_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchAdventureMoviesSuccess = (adventureMovies, isPage) => ({
	type: isPage
        ? moviesActionTypes.FETCH_ADVENTURE_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_ADVENTURE_MOVIES_SUCCESS,
	payload: adventureMovies,
});

// Stores the fetch error message in Redux state.
export const fetchAdventureMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_ADVENTURE_MOVIES_FAILURE,
	payload: error,
});

// Fetches Adventure movies and dispatches request/success/failure actions.
export const fetchAdventureMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchAdventureMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const adventureMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchAdventureMoviesSuccess(adventureMovies, isPage));
                } else dispatch(fetchAdventureMoviesSuccess(adventureMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchAdventureMoviesFailure(errorMessage));
			});
	};
};

// SplashAnimation
/**
 * SplashAnimation movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchAnimationMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_ANIMATION_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchAnimationMoviesSuccess = (animationMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_ANIMATION_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_ANIMATION_MOVIES_SUCCESS,
	payload: animationMovies,
});

// Stores the fetch error message in Redux state.
export const fetchAnimationMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_ANIMATION_MOVIES_FAILURE,
	payload: error,
});

// Fetches SplashAnimation movies and dispatches request/success/failure actions.
export const fetchAnimationMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchAnimationMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const animationMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchAnimationMoviesSuccess(animationMovies, isPage));
                } else dispatch(fetchAnimationMoviesSuccess(animationMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchAnimationMoviesFailure(errorMessage));
			});
	};
};

// Comedy
/**
 * Comedy movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchComedyMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_COMEDY_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchComedyMoviesSuccess = (comedyMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_COMEDY_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_COMEDY_MOVIES_SUCCESS,
	payload: comedyMovies,
});

// Stores the fetch error message in Redux state.
export const fetchComedyMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_COMEDY_MOVIES_FAILURE,
	payload: error,
});

// Fetches Comedy movies and dispatches request/success/failure actions.
export const fetchComedyMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchComedyMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const comedyMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchComedyMoviesSuccess(comedyMovies, isPage));
                } else dispatch(fetchComedyMoviesSuccess(comedyMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchComedyMoviesFailure(errorMessage));
			});
	};
};

// Horror
/**
 * Horror movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchHorrorMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_HORROR_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchHorrorMoviesSuccess = (horrorMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_HORROR_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_HORROR_MOVIES_SUCCESS,
	payload: horrorMovies,
});

// Stores the fetch error message in Redux state.
export const fetchHorrorMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_HORROR_MOVIES_FAILURE,
	payload: error,
});

// Fetches Horror movies and dispatches request/success/failure actions.
export const fetchHorrorMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchHorrorMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const horrorMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchHorrorMoviesSuccess(horrorMovies, isPage));
                } else dispatch(fetchHorrorMoviesSuccess(horrorMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchHorrorMoviesFailure(errorMessage));
			});
	};
};

// Netflix
/**
 * Netflix movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchNetflixMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_NETFLIX_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchNetflixMoviesSuccess = (netflixMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_NETFLIX_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_NETFLIX_MOVIES_SUCCESS,
	payload: netflixMovies,
});

// Stores the fetch error message in Redux state.
export const fetchNetflixMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_NETFLIX_MOVIES_FAILURE,
	payload: error,
});

// Fetches Netflix movies and dispatches request/success/failure actions.
export const fetchNetflixMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchNetflixMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const netflixMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchNetflixMoviesSuccess(netflixMovies, isPage));
                } else dispatch(fetchNetflixMoviesSuccess(netflixMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchNetflixMoviesFailure(errorMessage));
			});
	};
};

// Romance
/**
 * Romance movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchRomanceMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_ROMANCE_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchRomanceMoviesSuccess = (romanceMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_ROMANCE_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_ROMANCE_MOVIES_SUCCESS,
	payload: romanceMovies,
});

// Stores the fetch error message in Redux state.
export const fetchRomanceMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_ROMANCE_MOVIES_FAILURE,
	payload: error,
});

// Fetches Romance movies and dispatches request/success/failure actions.
export const fetchRomanceMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchRomanceMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const romanceMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchRomanceMoviesSuccess(romanceMovies, isPage));
                } else dispatch(fetchRomanceMoviesSuccess(romanceMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchRomanceMoviesFailure(errorMessage));
			});
	};
};

// Top Rated
/**
 * Top Rated movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchTopRatedMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_TOP_RATED_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchTopRatedMoviesSuccess = (topRatedMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_TOP_RATED_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_TOP_RATED_MOVIES_SUCCESS,
	payload: topRatedMovies,
});

// Stores the fetch error message in Redux state.
export const fetchTopRatedMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_TOP_RATED_MOVIES_FAILURE,
	payload: error,
});

// Fetches Top Rated movies and dispatches request/success/failure actions.
export const fetchTopRatedMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchTopRatedMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const topRatedMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchTopRatedMoviesSuccess(topRatedMovies, isPage));
                } else dispatch(fetchTopRatedMoviesSuccess(topRatedMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchTopRatedMoviesFailure(errorMessage));
			});
	};
};

// Trending
/**
 * Trending movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchTrendingMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_TRENDING_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchTrendingMoviesSuccess = (trendingMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_TRENDING_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_TRENDING_MOVIES_SUCCESS,
	payload: trendingMovies,
});

// Stores the fetch error message in Redux state.
export const fetchTrendingMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_TRENDING_MOVIES_FAILURE,
	payload: error,
});

// Fetches Trending movies and dispatches request/success/failure actions.
export const fetchTrendingMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchTrendingMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const trendingMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchTrendingMoviesSuccess(trendingMovies, isPage));
                } else dispatch(fetchTrendingMoviesSuccess(trendingMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchTrendingMoviesFailure(errorMessage));
			});
	};
};

// Upcoming
/**
 * Upcoming movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchUpcomingMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_UPCOMING_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchUpcomingMoviesSuccess = (upcomingMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_UPCOMING_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_UPCOMING_MOVIES_SUCCESS,
	payload: upcomingMovies,
});

// Stores the fetch error message in Redux state.
export const fetchUpcomingTrendingMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_UPCOMING_MOVIES_FAILURE,
	payload: error,
});

// Fetches Upcoming movies and dispatches request/success/failure actions.
export const fetchUpcomingMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchUpcomingMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const upcomingMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchUpcomingMoviesSuccess(upcomingMovies, isPage));
                } else dispatch(fetchUpcomingMoviesSuccess(upcomingMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchUpcomingTrendingMoviesFailure(errorMessage));
			});
	};
};

// Latest
/**
 * Latest movie action creators and async thunk.
 */

// Dispatched when the fetch request starts.
export const fetchLatestMoviesRequest = () => ({
	type: moviesActionTypes.FETCH_LATEST_MOVIES_REQUEST,
});

// Selects replace vs append behavior based on `isPage`.
export const fetchLatestMoviesSuccess = (latestMovies, isPage) => ({
    type: isPage
        ? moviesActionTypes.FETCH_LATEST_MOVIES_SUCCESS
        : moviesActionTypes.LOAD_MORE_LATEST_MOVIES_SUCCESS,
	payload: latestMovies,
});

// Stores the fetch error message in Redux state.
export const fetchLatestTrendingMoviesFailure = error => ({
	type: moviesActionTypes.FETCH_LATEST_MOVIES_FAILURE,
	payload: error,
});

// Fetches Latest movies and dispatches request/success/failure actions.
export const fetchLatestMoviesAsync = (fetchUrl, isPage) => {
	return dispatch => {
		dispatch(fetchLatestMoviesRequest());
		axios
			.get(fetchUrl)
			.then(res => {
				// Normalize movies by adding a consistent `isFavourite` field for client state.
				const latestMovies = res.data.results.map(el => ({
					...el,
					isFavourite: false,
				}));
				
				// `isPage` determines whether movies are replaced or appended.
                if (isPage) {
                    dispatch(fetchLatestMoviesSuccess(latestMovies, isPage));
                } else dispatch(fetchLatestMoviesSuccess(latestMovies));
			})
			.catch(error => {
				const errorMessage = error.message;

				// Store a serializable error message for the UI.
				dispatch(fetchLatestTrendingMoviesFailure(errorMessage));
			});
	};
};
