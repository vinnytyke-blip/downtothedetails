import React, { useRef, useEffect } from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { images } from "../../assets";

const harleyPhotos = [
    require("../../assets/herophotos/IMG_7868.jpeg"),
    require("../../assets/herophotos/IMG_7762.jpeg"),
    require("../../assets/herophotos/harley pic 1 for website.webp"),
    require("../../assets/herophotos/harley pic 2 for website.webp"),
    require("../../assets/herophotos/harley pic 3 for website.webp"),
    require("../../assets/herophotos/harley pic 4 for website.webp"),
    require("../../assets/herophotos/harley pic 5 for website.webp"),
    require("../../assets/herophotos/harley pic 6 for website.webp"),
    require("../../assets/herophotos/harley pic 7 for website.webp"),
    require("../../assets/herophotos/harley pic 8 for website.webp"),
    require("../../assets/herophotos/harley pic 9 for website.webp"),
    require("../../assets/herophotos/harley pic 10 for website.webp"),
    require("../../assets/herophotos/harley pic 11 for website.webp")
];
const galleryPhotos = [...new Set([...harleyPhotos, ...images])];

const Gallery = ({ onClose }) => {
    const galleryRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (galleryRef.current && !galleryRef.current.contains(event.target)) {
                onClose(); // Close the gallery when clicked outside
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [onClose]);

    return (
        <div className="gallery-overlay">
            <div className="gallery-container" ref={galleryRef} style={{ padding: '10px' }}>
                <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
    <Masonry gutter="5px">
        {galleryPhotos.map((image, index) => (
            <img
                key={index}
                src={image}
                alt={index < harleyPhotos.length ? "Harley-Davidson detailing by Down to the Details" : "Down to the Details portfolio"}
                loading="lazy"
                style={{
                    width: "100%",
                    display: "block",
                    borderRadius: "8px",
                    objectFit: "cover",
                }}
            />
        ))}
    </Masonry>
</ResponsiveMasonry>

            </div>
        </div>
    )
}

export default Gallery;