// Wait until the HTML page is loaded
document.addEventListener("DOMContentLoaded", function ()
{
    // Select all navigation links
    const navLinks = document.querySelectorAll(".kmv-navbar .nav-link, .kmv-navbar .kmv-nav-btn");

    // Close mobile menu after clicking a link
    navLinks.forEach(function (link)
    {
        link.addEventListener("click", function ()
        {
            const menu = document.getElementById("kmvMenu");
            if (menu && menu.classList.contains("show"))
            {
                const collapse = bootstrap.Collapse.getInstance(menu);
                if (collapse)
                {
                    collapse.hide();
                }
            }
        });
    });

    // Simple welcome message in browser console
    console.log("Keesha Mortgage Vault website loaded!");
});