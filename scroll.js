window.addEventListener("scroll", function () {

    // How far the user has scrolled
    const scrollTop = window.scrollY;

    // Total scrollable height
    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    // Convert to percentage
    const scrollPercentage =
        (scrollTop / documentHeight) * 100;

    // Move the progress bar
    document.getElementById("progressBar").style.width =
        scrollPercentage + "%";

});