/*
 * This file is a redux auth slice for FakeFlix:
 * - Defines the initial auth state (currentUser, loading, error)
 * - Exports a reducer that updates that state for sign-in/sign-up/sign-out actions
 */

import { authActionTypes } from "./auth.types"

// The default starting value that defines the status of the auth state before any actions (like sign-in) happen.

const initialState = {
    currentUser: null,
    error: null,
    loading: false
}

// Auth reducer: Redux function for the application's auth state, keeping it in sync with dispatched actions.
// Stores the current user, tracks loading during auth requests, and saves errors.

const authReducer = (state = initialState, action) => {
    // Look at the action type and decide how auth state should change.
    switch (action.type) {
        // Any sign-in/sign-up attempt begins: turn on loading so UI can show a spinner/disable buttons.
        case authActionTypes.EMAIL_SIGN_IN_START:
        case authActionTypes.GOOGLE_SIGN_IN_START:
        case authActionTypes.ANONYMOUS_SIGN_IN_START:
        case authActionTypes.SIGN_UP_START:
            return {
                ...state,
                loading: true
            }
        // Sign-in worked: store the user object in state and clear loading/error.
        case authActionTypes.SIGN_IN_SUCCESS:
            return {
                ...state,
                currentUser: action.payload,
                loading: false,
                error: null
            }
        // Sign-out worked: remove the user from state and clear loading/error.
        case authActionTypes.SIGN_OUT_SUCCESS:
            return {
                ...state,
                currentUser: null,
                loading: false,
                error: null
            }
        // Something failed: stop loading and save the error so the UI can display it.
        case authActionTypes.SIGN_IN_FAILURE:
        case authActionTypes.SIGN_UP_FAILURE:
        case authActionTypes.SIGN_OUT_FAILURE:
            return {
                ...state,
                error: action.payload,
                loading: false
            }
        // For any unrelated action, keep auth state exactly the same.
        default:
            return state
    }
}

export default authReducer
