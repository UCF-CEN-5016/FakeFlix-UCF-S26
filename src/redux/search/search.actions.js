/**
 * This file contains action creators for managing search-related state in the Redux store.
 * 
 * The actions defined here include:
 * - Updating the search input value.
 * - Clearing the search input value.
 * - Fetching search results asynchronously from an API.
 * - Handling success and failure of search result retrieval.
 * 
 * These actions are used to manage the search functionality in the application, including
 * dispatching asynchronous requests and processing the results to update the Redux state.
 */

/**
 * Action types for search-related actions.
 */
import { searchActionTypes } from "./search.types";
import axios from "../../axiosInstance";
import requests from "../../requests";

/**
 * Action to change the search input value.
 * @param {string} inputValue - The new value for the search input.
 * @returns {Object} The action object.
 */
export const changeSearchInputValue = inputValue => ({
	type: searchActionTypes.CHANGE_SEARCH_INPUT_VALUE,
	payload: inputValue
})

/**
 * Action to clear the search input value.
 * @returns {Object} The action object.
 */
export const clearSearchInputValue = () => ({
	type: searchActionTypes.CLEAR_SEARCH_INPUT_VALUE
})

/**
 * Action to initiate a request for search results.
 * @param {string} searchQuery - The search query string.
 * @returns {Object} The action object.
 */
export const fetchSearchResultsRequest = searchQuery => ({
	type: searchActionTypes.FETCH_SEARCH_RESULTS_REQUEST,
	payload: searchQuery
})

/**
 * Action to handle successful retrieval of search results.
 * @param {Array} searchResults - The search results data.
 * @returns {Object} The action object.
 */
export const fetchSearchResultsSuccess = searchResults => ({
	type: searchActionTypes.FETCH_SEARCH_RESULTS_SUCCESS,
	payload: searchResults
})

/**
 * Action to handle failure in retrieving search results.
 * @param {string} errorMessage - The error message.
 * @returns {Object} The action object.
 */
export const fetchSearchResultsFailure = errorMessage => ({
	type: searchActionTypes.FETCH_SEARCH_RESULTS_FAILURE,
	payload: errorMessage
})

/**
 * Asynchronous action to fetch search results based on a query.
 * @param {string} searchQuery - The search query string.
 * @returns {Function} A thunk function that dispatches actions based on the API response.
 */
export const fetchSearchResultsAsync = searchQuery => {
	return dispatch => {
		dispatch(fetchSearchResultsRequest(searchQuery));
		axios.get(`${requests.fetchSearchQuery}${searchQuery}`)
			.then(response => {
				const { data: { results } } = response;
				const filteredResults = results.filter(result => result.media_type !== 'person');
				dispatch(fetchSearchResultsSuccess(filteredResults));
			})
			.catch(err => {
				dispatch(fetchSearchResultsFailure(err.message));
			});
	}
}