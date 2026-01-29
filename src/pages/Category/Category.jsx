/**
 * Category.jsx
 *
 * This component is responsible for rendering a category page that displays
 * a list of media items (such as movies or TV shows) based on the current route.
 * It integrates Redux for state management, supports infinite scrolling via
 * lazy loading, and uses animations for smoother UI transitions.
 *
 * The component fetches paginated category data, renders posters for each item,
 * and handles loading and error states gracefully.
 */


import "./category.scss"
import Poster from "../../components/Poster/Poster";
import SkeletonPage from "../../components/SkeletonPage/SkeletonPage";
import SkeletonPoster from "../../components/SkeletonPoster/SkeletonPoster";
import { motion } from "framer-motion";
import { staggerHalf } from "../../motionUtils";
import { useState } from "react";
import { useRetrieveCategory } from "../../hooks/useRetrieveCategory";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import useLazyLoad from "../../hooks/useLazyLoad";

/**
 * Category Component
 *
 * This functional React component renders a category view based on URL parameters.
 * It retrieves category-specific data, manages pagination state, and triggers
 * additional data loading when the user scrolls near the bottom of the page.
 * React Router match object which contain the route information
 */

const Category = ({ match }) => {
     /**
     * State variable that tracks the current page number for pagination.
     * Initialized to 2 since the first page is typically loaded by default.
     */
    const [page, setPage] = useState(2);
    /**
     * Extracts the URL path from the match object and splits it
     * to determine the content type (e.g., movie or tv).
     */
    const { url } = match;
    const slicedUrl = url.split("/");
     /**
     * Extracts the category name from the route parameters.
     */
    const { categoryName } = useParams();
     /**
     * Custom hook that retrieves category metadata and connects
     * the component to the appropriate Redux selector.
     */
    const categoryData = useRetrieveCategory(slicedUrl[1], categoryName, page);
       /**
     * Fallback selector used to prevent errors when categoryData
     * has not yet been initialized.
     */
    const preventUndefinedSelector = () => undefined;
     /**
     * Determines which Redux selector to use based on whether
     * category data is available.
     */
    const selector = categoryData ? categoryData.selector : preventUndefinedSelector;
    const selectedGenre = useSelector(selector);
     /**
     * Accesses category-related state from the Redux store,
     * including data, loading, and error flags.
     */
     /**
     * Callback function that increments the page number
     * to trigger loading additional results.
     */
    const handleLoadMore = () => setPage(page => page + 1);
     /**
     * Custom hook that enables lazy loading by observing
     * when the user scrolls to the end of the page.
     * Returns a reference element and an intersection state.
     */
    const [endPageRef, isIntersecting] = useLazyLoad(handleLoadMore);

    return (
        <div className="Category">
            {categoryData ? (
                <>
                    <h2 className="Category__title">{categoryData.title}</h2>

                    <motion.div
                        className="Category__wrp"
                        variants={staggerHalf}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                    >
                        {selectedGenre.data && selectedGenre.data.length > 0
                            && selectedGenre.data.map(result => (
                                <Poster
                                    key={result.id}
                                    item={result}
                                    {...result}
                                />
                            ))
                        }
                        {selectedGenre.loading && <div className='Category__subtitle'><SkeletonPoster /></div>}
                        {selectedGenre.error && <div className='Category__subtitle'>Oops, an error occurred.</div>}
                        <div className={`Category__endPage ${isIntersecting ? 'intersected' : null}`} ref={endPageRef} />
                    </motion.div>
                </>
            ) : <SkeletonPage />}
        </div>
    )
}

export default Category
