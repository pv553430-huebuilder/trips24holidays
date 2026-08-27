/* =====================================================
   TRIPS24X7 HOLIDAYS
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Trips24x7 Holidays website loaded successfully.");

});

document.addEventListener("DOMContentLoaded", () => {

    const images = [
        "images/Girls-Goa.png",
        "images/Goa-Youth Trip.png",
        "images/Manali-solang.png",
        "images/spiti-valley.png"
    ];

    const cards = document.querySelectorAll(".destination-card");

    cards.forEach((card) => {
        const img = card.querySelector("img");

        if (img) {
            const randomIndex = Math.floor(Math.random() * images.length);
            img.src = images[randomIndex];
        }
    });

});

document.addEventListener("DOMContentLoaded", () => {

    const destinationImages = [
        "images/Girls-Goa.png",
        "images/Goa-Youth-Trip.png",
        "images/Manali-solang.png",
        "images/spiti-valley.png"
    ];

    const destinationCards = document.querySelectorAll(".destination-card");

    // Images ko randomly shuffle karo
    const shuffledImages = [...destinationImages]
        .sort(() => Math.random() - 0.5);

    destinationCards.forEach((card, index) => {

        const image = card.querySelector("img");

        if (!image) return;

        // 10 cards ke liye images repeat hongi
        image.src = shuffledImages[index % shuffledImages.length];

    });

});