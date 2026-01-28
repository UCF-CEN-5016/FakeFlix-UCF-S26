/*
This file acts as the entry point for the authentication page.
It serves as a container that displays the background visuals and toggles between Login and Registration forms based on user interaction.
*/
import "./auth.scss";
import { useState } from "react";
import SignIn from "../../components/SignIn/SignIn";
import SignUp from "../../components/SignUp/SignUp";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  staggerOne,
  authFadeInUpVariants,
  modalVariants,
  authPageFadeInVariants,
} from "../../motionUtils";
import { LOGO_URL, SIGNIN_BGIMG_URL } from "../../requests.js";
import { useSelector } from "react-redux";
import { selectAuthErrors } from "../../redux/auth/auth.selectors";

/*
This component renders the main authentication layout including background image and central modal.
It manages local state to determine which form is currently visible
*/
const Auth = () => {
  // Determines which form is active: 'true' displays Sign In, 'false' displays Sign Up
  const [isSignedUp, setIsSignedUp] = useState(true);
  // Accesses global state to check for any login or registration errors
  const authError = useSelector(selectAuthErrors);

  return (
    <motion.div
      className="Auth"
      variants={authPageFadeInVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Overlay to improve text readability against the background */}
      <div className="Auth__opacityLayer" />
      {/* Full screen background image defined in requests.js */}
      <div
        className="Auth__bgLayer"
        style={{ backgroundImage: `url(${SIGNIN_BGIMG_URL})` }}
      />
      <Link to="/" className="Auth__logo">
        <img className="Auth__logo--img" src={LOGO_URL} alt="Fakeflix_logo" />
      </Link>
      {/* Central modal container that holds the forms */}
      <motion.div
        className="Auth__content"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        <motion.div
          variants={staggerOne}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <motion.h2
            variants={authFadeInUpVariants}
            className="Auth__content--title"
          >
            {isSignedUp ? "Sign In" : "Sign Up"}
          </motion.h2>
          <motion.small
            variants={authFadeInUpVariants}
            className="Auth__content--disclaimer"
          >
            {`Pay attention: this is not the original Netflix ${
              isSignedUp ? "sign in" : "sign up"
            }. Don't insert your real credentials here!`}
          </motion.small>
          {/* Conditional logic that renders the SignIn component if isSignedUp is true, otherwise renders SignUp component */}
          {isSignedUp ? <SignIn /> : <SignUp />}
          {authError && (
            <motion.p
              variants={authFadeInUpVariants}
              className="Auth__content--errors"
            >
              {authError}
            </motion.p>
          )}
          <motion.hr
            variants={authFadeInUpVariants}
            className="Auth__content--divider"
          />
          <motion.small
            variants={authFadeInUpVariants}
            className="Auth__content--toggleView"
          >
            {isSignedUp
              ? `Haven't you registered yet? `
              : "Do you already have an account? "}
            {/* Toggles state to switch the visible form */}
            <span
              className="toggler"
              onClick={() => setIsSignedUp(!isSignedUp)}
            >
              {isSignedUp ? "Sign Up" : "Sign In"}
            </span>
          </motion.small>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Auth;
