/*
 * Searchbar:
 * This file implements a collapsible search bar component for Fakeflix.
 * The search bar allows users to search for movie titles and other people in the website.
 *
 * Key features:
 * - Search input field that can be expanded and collapsed
 * - Real-time search that updates as the user types
 * - Automatic navigation to search results page
 * - Click-outside detection to collapse the search bar when clicking elsewhere
 */
import "./searchbar.scss"
import { useRef, useState } from "react";
import { useHistory } from "react-router-dom";
import { useDispatch } from "react-redux";
import { changeSearchInputValue, clearSearchInputValue, fetchSearchResultsAsync } from "../../redux/search/search.actions";
import { FiSearch } from "react-icons/fi";
import { RiCloseFill } from "react-icons/ri";
import useOutsideClick from "../../hooks/useOutsideClick";

/*
 * Function Searchbar:
 *
 * Renders a search bar that can be toggled to open and close. When open, users can type
 * search queries which trigger real-time search results. The component manages both
 * local UI state and dispatches actions to update global Redux state.
 *
 * Return: The rendered Searchbar component
 */
const Searchbar = () => {

    const history = useHistory();
    const dispatch = useDispatch();
    const [searchInputToggle, setSearchInputToggle] = useState(false);
    const [searchInput, setSearchInput] = useState("");
    const searchbarRef = useRef();
    const searchInputRef = useRef();

    /*
     * Function useOutsideClick:
     *
     * Detects clicks outside the search bar component. When a click occurs outside
     * and the search bar is currently open, this callback clears the
     * search input and collapses the search bar back to its closed state.
     */
    useOutsideClick(searchbarRef, () => {
        if (searchInputToggle) {
            setSearchInput("");
            setSearchInputToggle(false);
        }
    });

    /*
     * Function handleSearchInputToggle:
     *
     * Toggles the expanded state of the search input field.
     * When called, it focuses the input field and flips the toggle state,
     * allowing users to open or close the search bar by clicking the search icon.
     */
    const handleSearchInputToggle = () => {
        searchInputRef.current.focus();
        setSearchInputToggle(!searchInputToggle);
    };

    /*
     * Function clearSearchInputToggle:
     *
     * Clears the current search query and resets the application state.
     * Called when the user clicks the clear (X) button in the search bar.
     */
    const clearSearchInputToggle = () => {
        setSearchInput("");
        dispatch(clearSearchInputValue());
        history.push("/browse");
    };

    /*
     * handleSearchInput
     * 
     * Handles changes to the search input field as the user types.
     * This function implements real-time search functionality.
     */
    const handleSearchInput = event => {
        const { value } = event.target;
        setSearchInput(value);
        dispatch(changeSearchInputValue(value));

        if (value.length > 0) {
            history.push(`/search?q=${value}`);
            dispatch(fetchSearchResultsAsync(value));
        } else history.push("/browse");
    };

    return (
        <div className="Searchbar" ref={searchbarRef}>
            <input
                type="text"
                placeholder="Search titles, people"
                value={searchInput}
                onChange={handleSearchInput}
                ref={searchInputRef}
                className={`Searchbar--search ${searchInputToggle && "Searchbar--active"}`}
            />
            <div
                className="Searchbar--toggler"
                onClick={handleSearchInputToggle}
            >
                <FiSearch size="1.5em" />
            </div>
            <div
                className={`Searchbar--clear ${searchInputToggle && searchInput.length && "typing"}`}
                onClick={clearSearchInputToggle}
            >
                <RiCloseFill />
            </div>
        </div>
    )
}

export default Searchbar
