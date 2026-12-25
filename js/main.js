// Start Features
let featuresNav = document.querySelectorAll(".features .nav li");
let tabContent = document.querySelectorAll(".features .tab-content");
featuresNav.forEach((li) => {
    li.addEventListener("click", (e) => {
        featuresNav.forEach((item) => item.classList.remove("active"));
        e.target.classList.add("active");
        let targetTab = e.target.classList[0];
        tabContent.forEach((tab) => {
            if (tab.dataset.tab === targetTab) {
                tab.style.display = "flex";
            }
        });
    });
});
// End Features
