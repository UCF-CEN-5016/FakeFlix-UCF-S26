import "./playAnimation.scss"
import { useEffect, useRef } from "react";
import { useHistory } from "react-router-dom";
import { TADUM_SOUND_URL } from "../../requests";

/**
 * PlayAnimation Component
 * Handles the introductory animation and sound effect
 * before redirecting the user to the browse page
 */

const PlayAnimation = () => {

  // Access the browser history for programmatic navigation
	let history = useHistory();

  // Create a reference to the hidden audio element to control playback
	const soundRef = useRef(null);

  /**
   * Resets the Tadum audio to the beginning and plays it
   * Invoked immediately when the component mounts
   */
	const handleTadum = () => {
		soundRef.current.currentTime = 0;
		soundRef.current.play();
	}

	useEffect(() => {

    // Trigger the sound effect
		handleTadum();

    // Set a timer to match the duration of the animationa and sound
    // After the 4.2 seconds, redirect to the browse page
		setTimeout(() => {
			history.push('/browse')
		}, 4200)
	}, [history])

	return (
		<div className='PlayAnimation__wrp'>
      {/* Hidden audio element linked to the soundRef */}
			<audio ref={soundRef} src={TADUM_SOUND_URL} />
      {/* Branding text that is styled and animated with CSS*/}
			<span className="PlayAnimation__text">
				FAKEFLIX
			</span>
		</div>
	)
}

export default PlayAnimation
