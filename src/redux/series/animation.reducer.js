// This file contains a Redux reducer, which is a special function that updates the internal state of an object based on a given action (here split into "type", and "payload"). Here the initial state is blank (declared below), so this function simply requests new data and updates the variable on success.

import { seriesActionTypes } from "./series.types";

// A blank placeholder for the data of the animation series we are going to request.
const initialState = {
  loading: false,
  error: "",
  data: [],
};

const animationSeriesReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case seriesActionTypes.FETCH_ANIMATION_SERIES_REQUEST:
      // On a "request" action no data is returned, the loading state is simply set to true indicating data needs to be fetched.
      return {
        ...state,
        loading: true,
      };
    case seriesActionTypes.FETCH_ANIMATION_SERIES_SUCCESS:
      // On a "success" action we assign the data we got to the variable and set loading to false since we finished fetching the data, and clear any error that may have been set.
      return {
        ...state,
        data: payload,
        loading: false,
        error: "",
      };
    case seriesActionTypes.LOAD_MORE_ANIMATION_SERIES_SUCCESS:
      // On a "load more" action we don't overwrite existing data, but instead add additional related series to the data array attribute, along with also unsetting loading and clearing any errors like above.
      return {
        ...state,
        data: [...state.data, ...payload],
        loading: false,
        error: "",
      };
    case seriesActionTypes.FETCH_ANIMATION_SERIES_FAILURE:
      // On a failure we clear the data and set the error to whatever we received from our request, along with unsetting loading.
      return {
        ...state,
        data: [],
        loading: false,
        error: payload,
      };
    default:
      return state;
  }
};

export default animationSeriesReducer;
