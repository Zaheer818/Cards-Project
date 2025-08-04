import React from 'react';
import './card.css'

const Cardheading = () => {
    return (
        <>
        <div className='Card'>
            <h2>Popular Product</h2>
        </div>
        <div className='Card2'>
                <button>New Arrival</button>
                <button>Featured</button>
                <button>Best selling</button>
            </div>
        </>
    );
}

export default Cardheading;
