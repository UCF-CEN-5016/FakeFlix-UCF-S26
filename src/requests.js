/**
 * @file requests.js
 * @description This file contains all API endpoint URLs and configuration constants
 * for the Fakeflix application. It defines URLs for fetching movie and TV series data
 * from The Movie Database (TMDB) API, as well as static asset URLs for images and sounds.
 * The endpoints are organized into general requests, movie-specific requests, and
 * TV series-specific requests, all sorted by popularity in descending order.
 */

import { getOneMonthAgoReleaseDate } from "./utils";

// =============================================================================
// EXTERNAL URL CONSTANTS
// These constants define URLs for external resources like GitHub profile and assets
// =============================================================================

/** Base URL for the original creator's GitHub profile */
export const GITHUB_BASE_URL = "https://github.com/Th3Wall";

/** URL for the creator's GitHub avatar image */
export const GITHUB_AVATAR_URL = "https://avatars.githubusercontent.com/u/25078541?v=4";

/** Base URL for Fakeflix static assets hosted on jsDelivr CDN */
const GITHUB_ASSETS_BASE_URL = "https://cdn.jsdelivr.net/gh/Th3Wall/assets-cdn/Fakeflix";

// =============================================================================
// API CONFIGURATION CONSTANTS
// These constants configure the TMDB API requests for language and region
// =============================================================================

/** Language code for API requests (English - United States) */
export const LANG = "en-US";

/** Region code for API requests (United States) */
export const REGION = "US";

// =============================================================================
// IMAGE AND MEDIA URL CONSTANTS
// These constants define URLs for images and media files used throughout the app
// =============================================================================

/** Base URL for TMDB images at original resolution */
export const BASE_IMG_URL = "https://image.tmdb.org/t/p/original";

/** Fallback image URL displayed when a movie/series poster is unavailable */
export const FALLBACK_IMG_URL = `${GITHUB_ASSETS_BASE_URL}/Fakeflix_readme.png`;

/** URL for the main Fakeflix logo displayed in the navbar */
export const LOGO_URL = `${GITHUB_ASSETS_BASE_URL}/Fakeflix_logo.png`;

/** URL for the mobile-friendly Fakeflix logo/favicon */
export const MOBILE_LOGO_URL = `${GITHUB_ASSETS_BASE_URL}/Fakeflix_favicon_192.png`;

/** URL for the default user profile picture */
export const PROFILE_PIC_URL = `${GITHUB_ASSETS_BASE_URL}/Fakeflix_profilepic.png`;

/** URL for the sign-in page background image */
export const SIGNIN_BGIMG_URL = `${GITHUB_ASSETS_BASE_URL}/Fakeflix_auth_bg.jpg`;

/** URL for the Netflix-style "Ta-Dum" sound effect played on app load */
export const TADUM_SOUND_URL = `${GITHUB_ASSETS_BASE_URL}/Fakeflix_TaDum.mp3`;

// =============================================================================
// API REQUEST CONFIGURATION
// These variables are used to build the TMDB API endpoint URLs
// =============================================================================

/** Date string representing one month ago, used to filter recently released movies */
const ONEMONTHAGO = getOneMonthAgoReleaseDate();

/** TMDB API key loaded from environment variables for authentication */
const { REACT_APP_API_KEY } = process.env;

// =============================================================================
// TMDB API ENDPOINT URLS
// This object contains all the API endpoint URLs for fetching movie and TV data
// from The Movie Database (TMDB) API. Each endpoint includes the API key,
// language preference, and sorting/filtering parameters.
// =============================================================================

const requests = {
	// -------------------------------------------------------------------------
	// General Search and Discovery Endpoints
	// These endpoints are used for searching across all content types
	// -------------------------------------------------------------------------

	/** Endpoint for multi-search (searches movies, TV shows, and people) - requires query string appended */
	fetchSearchQuery: `/search/multi?api_key=${REACT_APP_API_KEY}&language=${LANG}&query=`,

	/** Endpoint for fetching all trending content (movies and TV) from the past week */
	fetchTrendingAll: `/trending/all/week?api_key=${REACT_APP_API_KEY}&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for discovering movies released within the last month, sorted by popularity */
	fetchReleasedMoviesByOneMonth: `/discover/movie?api_key=${REACT_APP_API_KEY}&primary_release_date.gte=${ONEMONTHAGO}&sort_by=popularity.desc&language=${LANG}`,

	// -------------------------------------------------------------------------
	// Movie Endpoints
	// These endpoints fetch movie data filtered by trending status, rating, or genre
	// Genre IDs are defined by TMDB (e.g., 28=Action, 35=Comedy, 27=Horror)
	// -------------------------------------------------------------------------

	/** Endpoint for fetching trending movies from the past week */
	fetchTrendingMovies: `/trending/movie/week?api_key=${REACT_APP_API_KEY}&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching upcoming movie releases */
	fetchUpcomingMovies: `/movie/upcoming?api_key=${REACT_APP_API_KEY}&language=${LANG}`,

	/** Endpoint for fetching top-rated movies in the US region */
	fetchTopRated: `/movie/top_rated?api_key=${REACT_APP_API_KEY}&sort_by=popularity.desc&region=${REGION}`,

	/** Endpoint for fetching action movies (genre ID: 28) */
	fetchActionMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=28&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching adventure movies (genre ID: 12) */
	fetchAdventureMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=12&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching comedy movies (genre ID: 35) */
	fetchComedyMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=35&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching horror movies (genre ID: 27) */
	fetchHorrorMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=27&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching romance movies (genre ID: 10749) */
	fetchRomanceMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=10749&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching war movies (genre ID: 10752) */
	fetchWarMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=10752&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching animated movies (genre ID: 16) */
	fetchAnimationMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&with_genres=16&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for discovering all movies sorted by popularity */
	discoverMovies: `/discover/movie?api_key=${REACT_APP_API_KEY}&sort_by=popularity.desc&language=${LANG}`,

	// -------------------------------------------------------------------------
	// TV Series Endpoints
	// These endpoints fetch TV series data filtered by network, trending status, or genre
	// Genre IDs for TV differ from movies (e.g., 10759=Action & Adventure, 80=Crime)
	// -------------------------------------------------------------------------

	/** Endpoint for discovering all TV series sorted by popularity */
	discoverSeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching trending TV series from the past week */
	fetchTrendingSeries: `/trending/tv/week?api_key=${REACT_APP_API_KEY}&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching Netflix original series (network ID: 213) */
	fetchNetflixOriginals: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_networks=213&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching action & adventure TV series (genre ID: 10759) */
	fetchActionAdventureSeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=10759&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching animated TV series (genre ID: 16) */
	fetchAnimationSeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=16&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching comedy TV series (genre ID: 35) */
	fetchComedySeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=35&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching crime TV series (genre ID: 80) */
	fetchCrimeSeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=80&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching documentary TV series (genre ID: 99) */
	fetchDocumentarySeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=99&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching family TV series (genre ID: 10751) */
	fetchFamilySeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=10751&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching kids TV series (genre ID: 10762) */
	fetchKidsSeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=10762&sort_by=popularity.desc&language=${LANG}`,

	/** Endpoint for fetching sci-fi & fantasy TV series (genre ID: 10765) */
	fetchSciFiFantasySeries: `/discover/tv?api_key=${REACT_APP_API_KEY}&with_genres=10765&sort_by=popularity.desc&language=${LANG}`,
};

export default requests;
