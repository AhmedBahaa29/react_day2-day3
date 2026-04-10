import React, { useState } from "react";

const ImageSlider = () => {
  const images = [
    "https://static.vecteezy.com/system/resources/thumbnails/068/964/462/small/vibrant-hummingbird-feeding-red-flower-2023-photo.jpg",
    "https://media.istockphoto.com/id/1369151591/photo/bald-eagle-with-blurred-green-background.jpg?s=612x612&w=0&k=20&c=awKaNCYd03Z9mGsEXL-fVRsP39161taL5naeAtPUtmY=",
    "https://media.springernature.com/lw703/springer-static/image/art%3A10.1038%2F528452a/MediaObjects/41586_2015_Article_BF528452a_Figg_HTML.jpg",
    "https://images.panda.org/assets/images/pages/welcome/orangutan_1600x1000_279157.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    if (currentIndex === images.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentIndex === 0) {
      setCurrentIndex(images.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Image Slider</h1>

      <img
        src={images[currentIndex]}
        alt="slider"
        style={{ width: "600px", borderRadius: "10px" }}
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={prevImage} style={styles.btn}>
          Back
        </button>

        <button onClick={nextImage} style={styles.btn}>
          Next
        </button>
      </div>
    </div>
  );
};

const styles = {
  btn: {
    margin: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default ImageSlider;
