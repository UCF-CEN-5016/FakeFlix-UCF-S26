// This file centralizes the various authentication workflows for the Fakeflix app and creates workers and watchers to manage side effects in Redux
import { takeLatest, all, put, call } from "redux-saga/effects";
import { authActionTypes } from "./auth.types";
import { auth, createUserProfileDocument, getCurrentUser, googleProvider } from "../../firebase/firebaseUtils";
import { signInFailure, signInSuccess, signOutFailure, signOutSuccess, signUpFailure, signUpSuccess } from "./auth.actions";

// This function creates or retrieves a user profile document from Firebase, then dispatches success/failure actions to Redux based on the result.
export function* getSnapshotFromUserAuth(userAuth, additionalData) {
	try {
		const userRef = yield call(createUserProfileDocument, userAuth, additionalData);
		const userSnapshot = yield userRef.get();
		yield put(signInSuccess({ id: userSnapshot.id, ...userSnapshot.data() }));
	} catch (e) {
		yield put(signInFailure(e.message));
	}
}

// This function provides authentication option with Google Auth provider via Firebase, using it as a source of truth for authentication
export function* signInWithGoogle() {
	try {
		const { user } = yield auth.signInWithPopup(googleProvider);
		yield getSnapshotFromUserAuth(user);
	} catch (e) {
		yield put(signInFailure(e.message));
	}
}

// This function finds authentication option through email and password via Firebase. 
export function* signInWithEmail({payload: { email, password }}) {
	try {
		const { user } = yield auth.signInWithEmailAndPassword(email, password);
		yield getSnapshotFromUserAuth(user);
	} catch (e) {
		yield put(signInFailure(e.message));
	}
}

// This function enables authentication options without backend validation via Firebase
export function* signInAnonymously() {
	try {
		const { user } = yield auth.signInAnonymously();
		yield getSnapshotFromUserAuth(user);
	} catch (e) {
		yield put(signInFailure(e.message));
	}
}

// This function loads the state of the current user and checks if it's authenticated. 
export function* checkIfUserIsAuthenticated(){
	try {
		const userAuth = yield getCurrentUser();
		if (!userAuth) return;
		yield getSnapshotFromUserAuth(userAuth);
	} catch (e) {
		yield put(signInFailure(e.message));
	}
}

// This function enables user to sign out and dispatches a success message for 
export function* signOut(){
	try {
		yield auth.signOut();
		yield put(signOutSuccess());
	} catch (e) {
		yield put(signOutFailure(e.message));
	}
}

// This function sends a payload through email and password and sends a name, email, and password through the database. 
export function* signUp({payload: { displayName, email, password }}){
	try {
		const { user } = yield auth.createUserWithEmailAndPassword(email, password);
		yield put(signUpSuccess({ user, additionalData: { displayName } }))
	} catch (e) {
		yield put(signUpFailure(e.message));
	}
}

// This function allows data to be passed from sign up into sign in, removing extra step to sign in. 
export function* signInAfterSignUp({payload: { user, additionalData }}){
	yield getSnapshotFromUserAuth(user, additionalData);
}

// This function listens for email sign in and get the latest status of their authentication session
export function* onCheckUserSession(){
	yield takeLatest(authActionTypes.CHECK_USER_SESSION, checkIfUserIsAuthenticated);
}

// This function listens for google sign in and get the latest status
export function* onGoogleSignInStart(){
	yield takeLatest(authActionTypes.GOOGLE_SIGN_IN_START, signInWithGoogle);
}

// This function listens for email sign in and get the latest status
export function* onEmailSignInStart(){
	yield takeLatest(authActionTypes.EMAIL_SIGN_IN_START, signInWithEmail);
}

// This function listens for anonymous sign in and get the latest status 
export function* onAnonymousSignInStart(){
	yield takeLatest(authActionTypes.ANONYMOUS_SIGN_IN_START, signInAnonymously);
}

// This function listens for sign out and get the latest status 
export function* onSignOutStart(){
	yield takeLatest(authActionTypes.SIGN_OUT_START, signOut);
}

// This function listens for sign up and get the latest status
export function* onSignUpStart(){
	yield takeLatest(authActionTypes.SIGN_UP_START, signUp);
}

// This function listens for sign up request and returns success status on successful authentication
export function* onSignUpSuccess(){
	yield takeLatest(authActionTypes.SIGN_UP_SUCCESS, signInAfterSignUp);
}

// This function exports all the defined functions in this file and exports them to Redux store so all auth listeners are active. 
export function* authSagas() {
	yield all([
		call(onCheckUserSession),
		call(onGoogleSignInStart),
		call(onEmailSignInStart),
		call(onAnonymousSignInStart),
		call(onSignOutStart),
		call(onSignUpStart),
		call(onSignUpSuccess),
	]);
}