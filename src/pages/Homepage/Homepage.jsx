/*
    This file contains the Homepage component which displays the main page of the movie application.
    It includes a banner, rows of movies, and credits at the bottom.
*/
import "./homepage.scss"
import Banner from "../../components/Banner/Banner"
import Row from "../../components/Row/Row"
import Credits from "../../components/Credits/Credits";
import { useRetrieveData } from "../../hooks/useRetrieveData";
import { motion } from "framer-motion";
import { defaultPageFadeInVariants } from "../../motionUtils";

/*
    Gets movie data and displays the homepage with a banner, rows of movies, and credits
*/
const Homepage = () => {
    /*Gets an array ofdata for rows of movies*/
    const rows = useRetrieveData('movies');

    return (
        /*Animation of navigating the homepage*/
        <motion.div
            className="Homepage"
            variants={defaultPageFadeInVariants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {/*Displays the featured movie at the top of the homepage*/}
            <Banner />
            {/*Displays rows of movies*/}
            {rows && rows.map(props => (
                <Row key={props.id} {...props} />
            ))}
            {/*Displays the credits at the bottom of the homepage*/}
            <Credits />
        </motion.div>
    )
}

export default Homepage
