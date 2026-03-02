/*jslint browser */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const currentImage = document.getElementById("currentImage");
    const thumbnails = document.querySelectorAll(".thumb");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    let currentIndex = 0;

    function updateImage(index) {
        currentImage.src = thumbnails[index].dataset.full;

        thumbnails.forEach(function (thumb) {
            thumb.classList.remove("active");
        });

        thumbnails[index].classList.add("active");
        currentIndex = index;
    }

    thumbnails.forEach(function (thumb, index) {
        thumb.addEventListener("click", function () {
            updateImage(index);
        });
    });

    prevBtn.addEventListener("click", function () {
        let newIndex = currentIndex - 1;

        if (newIndex < 0) {
            newIndex = thumbnails.length - 1;
        }

        updateImage(newIndex);
    });

    nextBtn.addEventListener("click", function () {
        let newIndex = currentIndex + 1;

        if (newIndex >= thumbnails.length) {
            newIndex = 0;
        }

        updateImage(newIndex);
    });

});