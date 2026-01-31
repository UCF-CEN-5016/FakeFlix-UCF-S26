import { authActionTypes } from "./auth.types"

// Dispatches an action to verify the current user's authentication session.
export const checkUserSession = () => ({
    type: authActionTypes.CHECK_USER_SESSION
})

// Dispatches an action to initiate email sign-in with provided credentials.
export const emailSignInStart = emailAndPassword => ({
    type: authActionTypes.EMAIL_SIGN_IN_START,
    payload: emailAndPassword
})

// Dispatches an action to initiate Google sign-in.
export const googleSignInStart = () => ({
    type: authActionTypes.GOOGLE_SIGN_IN_START
})

// Dispatches an action to initiate anonymous sign-in.
export const anonymousSignInStart = () => ({
    type: authActionTypes.ANONYMOUS_SIGN_IN_START
})

// Dispatches an action indicating successful sign-in with user data.
export const signInSuccess = user => ({
    type: authActionTypes.SIGN_IN_SUCCESS,
    payload: user
})

// Dispatches an action indicating sign-in failure with error information.
export const signInFailure = error => ({
    type: authActionTypes.SIGN_IN_FAILURE,
    payload: error
})

// Dispatches an action to initiate sign-out.
export const signOutStart = () => ({
    type: authActionTypes.SIGN_OUT_START
})

// Dispatches an action indicating successful sign-out.
export const signOutSuccess = () => ({
    type: authActionTypes.SIGN_OUT_SUCCESS
})

//  Dispatches an action indicating sign-out failure with error information.
export const signOutFailure = error => ({
    type: authActionTypes.SIGN_OUT_FAILURE,
    payload: error
})

//  Dispatches an action to initiate user sign-up with provided credentials.
export const signUpStart = userCredentials => ({
    type: authActionTypes.SIGN_UP_START,
    payload: userCredentials
})

//  Dispatches an action indicating successful sign-up with user data and additional information.
export const signUpSuccess = ({ user, additionalData }) => ({
    type: authActionTypes.SIGN_UP_SUCCESS,
    payload: { user, additionalData }
})

// Dispatches an action indicating sign-up failure with error information.
export const signUpFailure = error => ({
    type: authActionTypes.SIGN_UP_FAILURE,
    payload: error
})