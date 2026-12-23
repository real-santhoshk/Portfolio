const customCursor = document.querySelector(".custom-cursor");

if (customCursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let cursorInitialized = false;

    const showCustomCursor = () => {
        if (cursorInitialized) {
            return;
        }
        cursorInitialized = true;

        document.documentElement.classList.add("custom-cursor-enabled");
        document.addEventListener("pointermove", (event) => {
            if (event.pointerType === "touch") {
                return;
            }

            customCursor.style.transform = `translate3d(${event.clientX - 6}px, ${event.clientY - 6}px, 0)`;
            customCursor.classList.add("is-visible");
        });
        document.addEventListener("pointerleave", () => {
            customCursor.classList.remove("is-visible");
        });
    };

    if (customCursor.complete && customCursor.naturalWidth > 0) {
        showCustomCursor();
    } else {
        customCursor.addEventListener("load", showCustomCursor, { once: true });
    }
}

document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
});

document.addEventListener("dragstart", (event) => {
    event.preventDefault();
});

const sidebar = document.querySelector(".sidebar");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const sections = document.querySelectorAll("section[id]");

if (sidebar && menuToggle && navigation) {
    const sectionLinks = navigation.querySelectorAll("button[data-section]");
    const desktopQuery = window.matchMedia("(min-width: 769px)");

    const setMenuOpen = (isOpen) => {
        sidebar.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    };

    setMenuOpen(desktopQuery.matches);

    const updateActiveSection = () => {
        const activationLine = window.innerHeight * 0.45;
        let activeSection = null;

        sections.forEach((section) => {
            const bounds = section.getBoundingClientRect();
            if (bounds.top <= activationLine && bounds.bottom > activationLine) {
                activeSection = section;
            }
        });

        if (
            !activeSection &&
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
        ) {
            activeSection = sections[sections.length - 1];
        }

        sectionLinks.forEach((link) => {
            const isActive = Boolean(activeSection && link.dataset.section === activeSection.id);
            link.classList.toggle("is-active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    let scrollFrame = null;
    window.addEventListener(
        "scroll",
        () => {
            if (scrollFrame === null) {
                scrollFrame = requestAnimationFrame(() => {
                    updateActiveSection();
                    scrollFrame = null;
                });
            }
        },
        { passive: true }
    );
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navigation.addEventListener("click", (event) => {
        if (event.target.closest("button") && !desktopQuery.matches) {
            setMenuOpen(false);
        }
    });

    desktopQuery.addEventListener("change", (event) => {
        setMenuOpen(event.matches);
    });
}
