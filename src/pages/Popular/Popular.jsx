/**
 * Popular Page Component
 *
 * Renders the "Popular" page of the application.
 * - Fetches popular content using the `useRetrieveData` hook
 * - Displays each dataset as a `Row` component
 * - Displays application credits at the bottom of the page
 */
import "./popular.scss"
import Row from "../../components/Row/Row"
import Credits from "../../components/Credits/Credits";
import { useRetrieveData } from "../../hooks/useRetrieveData";
import { motion } from "framer-motion";
import { defaultPageFadeInVariants } from "../../motionUtils";

const Popular = () => {
	/**
	 * The hook returns an array of rows of movies,
	 * each containing an 'id' and props required by the 'Row' component.
	 */
	const rows = useRetrieveData('popular');

	/**
	 * The jsx maps through each row of data, displaying it properly with the Row component.
	 */
	return (
		<motion.div
			className="Popular"
			variants={defaultPageFadeInVariants}
			initial="initial"
			animate="animate"
			exit="exit"
		>
			{rows && rows.map(props => (
				<Row key={props.id} {...props} />
			))}
			<Credits />
		</motion.div>
	)
}

export default Popular