

//  ==================home1 &home 2==============================


const dropDowns = document.querySelectorAll(".home-down");

dropDowns.forEach(dropDown => {

    dropDown.addEventListener("click", function (e) {
        e.preventDefault();

        // get the parent li
        const parentLi = this.closest(".home-menu");

        // get the ul inside that li
        const option = parentLi.querySelector("ul");

        // toggle
        if (option.style.display === "flex") {
            option.style.display = "none";
        } else {
            option.style.display = "flex";
        }
    });

});


// ==================menu bar================================




 const menuToggle = document.querySelector(".menu-toggle");
    const menuIcon = document.querySelector(".menu-icon");
    const closeIcon = document.querySelector(".close-icon");
    const sidebar = document.querySelector("aside");

    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active");

        if (sidebar.classList.contains("active")) {
            menuIcon.style.display = "none";
            closeIcon.style.display = "block";
        } else {
            menuIcon.style.display = "block";
            closeIcon.style.display = "none";
        }
    });

