import "./myList.scss"
import Poster from "../../components/Poster/Poster";
import Credits from "../../components/Credits/Credits";
import { motion } from "framer-motion";
import { staggerHalf, defaultPageFadeInVariants } from "../../motionUtils";
import { useSelector } from "react-redux"
import { selectFavouritesList } from "../../redux/favourites/favourites.selectors"

// My List Page. Displays all the user's favourite movies and tv-shows.
const MyList = () => {

    // Get favourites from selectFavouritesList and store in favs variable.
    const favs = useSelector(selectFavouritesList);

    return (
        //animation
        <motion.div
            //components of the animation, imported from motionUtils.js
            //animation for page fade in is set to default
            className="MyList"
            variants={defaultPageFadeInVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            // Only show "My List" title if there are favourites to display.
            {favs && favs.length > 0 && (
                <h2 className="MyList__title">My List</h2>
            )}
            //components of the animation, imported from motionUtils.js
            //animation for wrapping div with stagger effect
            <motion.div
                className="MyList__wrp"
                variants={staggerHalf}
                initial="initial"
                animate="animate"
                exit="exit"
            >
                // Only show "My List" title if there are favourites to display.
                {favs && favs.length > 0
                    ? favs.map(result => (
                        <Poster
                            key={result.id}
                            item={result}
                            {...result}
                        />
                    ))
                    : (
                        // Message displayed if there are no favourites to show.
                        <h2 className="MyList__title">
                            Sorry, you don&apos;t have a favourite movie or tv-show yet.
                        </h2>
                    )
                }
            </motion.div>
            <Credits />
        </motion.div>
    )
}

export default MyList