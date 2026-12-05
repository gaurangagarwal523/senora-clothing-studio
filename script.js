// SENORA WEBSITE INTERACTIONS

document.addEventListener("DOMContentLoaded", function() {
    // Mobile navigation menu
    const menuButton = document.getElementById("menuButton");
    const mainNav = document.getElementById("mainNav");

    if (menuButton && mainNav) {
        menuButton.addEventListener("click", function() {
            mainNav.classList.toggle("active");
        });
    }

    // Featured image slider on the home page
    const heroImage = document.getElementById("heroImage");
    const nextImage = document.getElementById("nextImage");
    const previousImage = document.getElementById("previousImage");

    if (heroImage && nextImage && previousImage) {
        const sliderImages = [
            "images/hero-editorial.jpg",
            "images/collections/navratri-edit.jpg",
            "images/collections/festive-look.jpg",
            "images/collections/coord-sets.jpg"
        ];

        let currentImage = 0;

        function showNextImage() {
            currentImage = (currentImage + 1) % sliderImages.length;
            heroImage.setAttribute("src", sliderImages[currentImage]);
        }

        function showPreviousImage() {
            currentImage = (currentImage - 1 + sliderImages.length) % sliderImages.length;
            heroImage.setAttribute("src", sliderImages[currentImage]);
        }

        nextImage.addEventListener("click", showNextImage);
        previousImage.addEventListener("click", showPreviousImage);
    }

    // Product category filter on the collections page
    const filterButtons = document.querySelectorAll(".filter-button");
    const productCards = document.querySelectorAll(".collection-products .product-card");

    for (const filterButton of filterButtons) {
        filterButton.addEventListener("click", function() {
            let selectedCategory = "all";

            if (filterButton.classList.contains("filter-ethnic")) {
                selectedCategory = "ethnic";
            } else if (filterButton.classList.contains("filter-western")) {
                selectedCategory = "western";
            } else if (filterButton.classList.contains("filter-casual")) {
                selectedCategory = "casual";
            } else if (filterButton.classList.contains("filter-festive")) {
                selectedCategory = "festive";
            }

            for (const button of filterButtons) {
                button.classList.remove("active");
            }
            filterButton.classList.add("active");

            for (const productCard of productCards) {
                if (selectedCategory === "all" || productCard.classList.contains(selectedCategory)) {
                    productCard.classList.remove("hidden");
                } else {
                    productCard.classList.add("hidden");
                }
            }
        });
    }
});
