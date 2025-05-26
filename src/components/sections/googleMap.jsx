import React from 'react'

const GoogleMap = () => {
    return (
        <div className="lg:pt-15 lg;pb-15 pb-10 pt-10 overflow-x-hidden">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.158350273333!2d-73.91066069999998!3d40.67047980000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25c5e7685222d%3A0xdd57c7430ec276d9!2s397%20Rockaway%20Ave%2C%20Brooklyn%2C%20NY%2011212!5e0!3m2!1sen!2sus!4v1748196486776!5m2!1sen!2sus"
                width="1920" height="497" style={{border: 0}} allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
    )
}

export default GoogleMap