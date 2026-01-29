
/*
This files purpose is to render individual poster cards for the Movies/TV shows.
It gives the posters functionality to add/remove from favourites, play, and open a modal with more details.
It uses Redux to change the global state when adding/removing from favourites and opening the modal.
*/

import "./rowPoster.scss";
import { BASE_IMG_URL, FALLBACK_IMG_URL } from "../../requests";
import { useDispatch } from "react-redux";
import { addToFavourites, removeFromFavourites } from "../../redux/favourites/favourites.actions";
import { FaPlus, FaMinus, FaPlay, FaChevronDown } from "react-icons/fa";
import useGenreConversion from "../../hooks/useGenreConversion";
import { showModalDetail } from "../../redux/modal/modal.actions";
import { Link } from "react-router-dom";

const RowPoster = result => {
	const { item, item: { title, original_name, original_title, name, genre_ids, poster_path, backdrop_path }, isLarge, isFavourite } = result;
	let fallbackTitle = title || original_title || name || original_name;
	const genresConverted = useGenreConversion(genre_ids);
	const dispatch = useDispatch();

	/* 
	handleAdd: this function is responsible for adding items to the user's favourites list. 
	it uses stopPropagation to prevent parent click triggers from activating.
	then it calls dispatch to update the global state (through Redux) by adding the current item to the favourites list.
	*/
	const handleAdd = event => {
		event.stopPropagation();
		dispatch(addToFavourites({ ...item, isFavourite }));
	};

	/*
	handleRemove: removes an item from the user's favourites list.
	it uses stopPropagation to prevent parent click triggers from activating.
	then it calls dispatch to update the global state (through Redux) by removing the current item from the favourites list.
	*/
	const handleRemove = event => {
		event.stopPropagation();
		dispatch(removeFromFavourites({ ...item, isFavourite }));
	};

	/*
	handleModalOpening: opens a modal window displaying detailed information about the selected item.
	Passes the the data using redux to display the modal
	*/
	const handleModalOpening = () => {
		dispatch(showModalDetail({ ...item, fallbackTitle, genresConverted, isFavourite }));
	}

	/*
	handlePlayAction: this function is triggered when the play icon is clicked.
	it uses stopPropagation to prevent parent click triggers from activating.
	Currently does not do anything. If you wanted to implement a play function you would likely do it from here.
	*/
	const handlePlayAction = event => {
		event.stopPropagation();
	};

	/*
	The code after this return statement is responsible for rendering clickable poster card.
	This poster card has the play, favourites, and modal toggle icons.
	*/
	return (
		<div
			className={`Row__poster ${isLarge && "Row__poster--big"}`}
			onClick={handleModalOpening}
		>
			{isLarge ? (
				poster_path ? (
					<img src={`${BASE_IMG_URL}/${poster_path}`} alt={fallbackTitle} />
				) : ""
			) : backdrop_path ? (
				<img src={`${BASE_IMG_URL}/${backdrop_path}`} alt={fallbackTitle} />
			) : (
				<>
					<img src={FALLBACK_IMG_URL} alt={fallbackTitle} />
					<div className="Row__poster__fallback">
						<span>{fallbackTitle}</span>
					</div>
				</>
			)}
			<div className="Row__poster-info">
				<div className="Row__poster-info--iconswrp">
					<Link
						className="Row__poster-info--icon icon--play"
						onClick={handlePlayAction}
						to={'/play'}
					>
						<FaPlay />
					</Link>
					{!isFavourite
						? (
							<button className='Row__poster-info--icon icon--favourite' onClick={handleAdd}>
								<FaPlus />
							</button>
						): (
							<button className='Row__poster-info--icon icon--favourite' onClick={handleRemove}>
								<FaMinus />
							</button>
						)}
					<button className='Row__poster-info--icon icon--toggleModal'>
						<FaChevronDown onClick={handleModalOpening}/>
					</button>
				</div>
				<div className="Row__poster-info--title">
					<h3>{fallbackTitle}</h3>
				</div>
				<div className="Row__poster-info--genres">
					{genresConverted && genresConverted.map(genre => (
						<span key={`Genre--id_${genre}`} className="genre-title">{genre}</span>
					))}
				</div>
			</div>
		</div>
	);
};

export default RowPoster;