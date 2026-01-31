/**
 *
 * This file creates the Category page component, that displays a list of
 * movies or TV shows belonging to a specific category (good naming btw)
 * 
 * It handles the fetching of category data based on the current route
 * It handles the rendering of the posters for each item in the category
 * It handles the loading additional pages of results as the user scrolls
 * It handles the displaying of loading skeletons and error states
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
 * Category React component.
 *
 * This category const renders a category page based on the current route and genre. 
 * it retrieves category data, selects the appropriate items, and supports
 * lazy loading additional results as the user scrolls further 
 *
*/

const Category = ({ match }) => {
    //tracks the page number
    const [page, setPage] = useState(2);
    // tacks the url and splits it into a different url
    const { url } = match;
    const slicedUrl = url.split("/");
    // gets category name from route params
    const { categoryName } = useParams();
    const categoryData = useRetrieveCategory(slicedUrl[1], categoryName, page);

    const preventUndefinedSelector = () => undefined;
    // uses the right selector when category data is available
    const selector = categoryData ? categoryData.selector : preventUndefinedSelector;
    const selectedGenre = useSelector(selector);
    // incrementes the page for more loading
    const handleLoadMore = () => setPage(page => page + 1);
    // handles the infinite scrolling when triggered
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
