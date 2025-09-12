import React from 'react';

const PropertyImageCarousel = ({ 
  images, 
  currentIndex, 
  onNext, 
  onPrev, 
  onThumbnailClick,
  propertyName 
}) => {
  const handleThumbnailClick = (index) => {
    if (onThumbnailClick) {
      onThumbnailClick(index);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        width: '100%',
        height: '500px',
        borderRadius: '12px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img
          src={images[currentIndex]}
          alt={`${propertyName} - View ${currentIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        
        {/* Navigation Buttons */}
        <button
          onClick={onPrev}
          style={{
            position: 'absolute',
            left: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2
          }}
        >
          &#8249;
        </button>
        
        <button
          onClick={onNext}
          style={{
            position: 'absolute',
            right: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2
          }}
        >
          &#8250;
        </button>
        
        {/* Image Counter */}
        <div style={{
          position: 'absolute',
          bottom: '15px',
          right: '15px',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '15px',
          fontSize: '12px',
          zIndex: 2
        }}>
          {currentIndex + 1} / {images.length}
        </div>
      </div>
      
      {/* Thumbnail Navigation */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginTop: '15px',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${propertyName} view ${index + 1}`}
            onClick={() => handleThumbnailClick(index)}
            style={{
              width: '60px',
              height: '60px',
              objectFit: 'cover',
              borderRadius: '8px',
              cursor: 'pointer',
              border: index === currentIndex ? '2px solid #4f46e5' : '2px solid transparent',
              opacity: index === currentIndex ? 1 : 0.7,
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default PropertyImageCarousel;