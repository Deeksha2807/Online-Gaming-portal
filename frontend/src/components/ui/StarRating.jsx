import { useState } from 'react';

const StarRating = ({ rating, setRating, readOnly = false }) => {
    const [hover, setHover] = useState(0);

    return (
        <div className="star-rating">
            {[...Array(5)].map((_, index) => {
                const ratingValue = index + 1;

                return (
                    <label key={index}>
                        {!readOnly && (
                            <input
                                type="radio"
                                name="rating"
                                value={ratingValue}
                                onClick={() => setRating(ratingValue)}
                                style={{ display: 'none' }}
                            />
                        )}
                        <span
                            className="star"
                            onMouseEnter={() => !readOnly && setHover(ratingValue)}
                            onMouseLeave={() => !readOnly && setHover(0)}
                            style={{
                                fontSize: '1.5rem',
                                color: ratingValue <= (hover || rating) ? '#ffc107' : '#4b4b4b',
                                cursor: readOnly ? 'default' : 'pointer',
                                transition: 'color 0.2s ease',
                                marginRight: '5px'
                            }}
                        >
                            ★
                        </span>
                    </label>
                );
            })}
        </div>
    );
};

export default StarRating;
