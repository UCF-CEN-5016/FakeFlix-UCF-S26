// Returns a date string (YYYY-MM-DD) representing exactly one month ago from today
export const getOneMonthAgoReleaseDate = () => {
    let date = new Date();
    date.setMonth(date.getMonth() - 1); // This removes the extra month
    let formattedDate = date.toJSON().slice(0,10); 

    return formattedDate;
}

// Extracts and returns only the year (YYYY) from a date string
export const dateToYearOnly = date => date.slice(0,4);

// Capitalizes the first letter of a string and keeps the rest unchanged
export const capitalizeFirstLetter = text => (
    text.charAt(0).toUpperCase() + text.slice(1)
);

// Returns a random index from an array
export const randomize = data => (
    Math.floor(Math.random() * data.length - 1) // This may lead to negative index
);

// Truncates text to length n and appends "..." if it exceeds that length
export const truncate = (text, n) => (
    text?.length > n ? text.substr(0, n - 1) + "..." : text
);