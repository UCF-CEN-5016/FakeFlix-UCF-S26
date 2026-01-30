/**
 *
 * Centralizes Framer Motion animation configuration for the Fakeflix app.
 * Exports easing curves and variant objects (hidden/visible, initial/animate/exit)
 * used by components for modals, auth pages, navbar, posters, banner, and page transitions.
 * All variants use the shared defaultEasing for consistent motion feel.
 * This basically controls all the animations for the web app.
 */

// Cubic-bezier easing curve used across animations for a natural motion.
export const defaultEasing = [0.6, -0.05, 0.01, 0.99];

// Stagger config: children animate 0.05s apart. Used for lists that animate in sequence.
export const staggerHalf = {
	animate: { transition: { staggerChildren: .05 } }
}

// Stagger config: children animate 0.1s apart. Slightly slower stagger for emphasis.
export const staggerOne = {
	animate: { transition: { staggerChildren: .1 } }
}

// Modal slide-up: hidden off bottom (top 100%), visible centered (top 50%). Used for detail modals.
export const modalVariants = {
	hidden: { opacity: 0, top: "100%", transition: { duration: .8, ease: defaultEasing } },
	visible: { opacity: 1, top: "50%", transition: { duration: .8, ease: defaultEasing } }
}

// Modal backdrop: fades in/out with short duration and slight delay when showing.
export const modalOverlayVariants = {
	hidden: { opacity: 0, transition: { duration: .2, delay: .2 } },
	visible: { opacity: 1, transition: { duration: .2 } }
}

// Modal content: fades in while moving up 60px (initial -> animate). For modal body content.
export const modalFadeInUpVariants = {
	initial: { y: 60, opacity: 0, transition: { duration: .8, ease: defaultEasing } },
	animate: { y: 0, opacity: 1, transition: { duration: .8, ease: defaultEasing } }
};

// Auth UI: gentle fade-in-up (30px). Used on sign-in/sign-up forms.
export const authFadeInUpVariants = {
	initial: { y: 30, opacity: 0, transition: { duration: .8, ease: defaultEasing } },
	animate: { y: 0, opacity: 1, transition: { duration: .8, ease: defaultEasing } }
};

// Navbar: simple fade in/out over 0.2s. For navbar show/hide on scroll or focus.
export const navbarFadeInVariants = {
	hidden: { opacity: 0, transition: { duration: .2 } },
	visible: { opacity: 1, transition: { duration: .2 } }
}

// Row poster cards: fade-in-up (20px) on enter, fade-out-down on exit. Per-poster animation.
export const posterFadeInVariants = {
	initial: { y: 20, opacity: 0, transition: { duration: .5, ease: defaultEasing } },
	animate: { y: 0, opacity: 1, transition: { duration: .5, ease: defaultEasing } },
	exit: { y: 20, opacity: 0, transition: { duration: .5, ease: defaultEasing } }
};

// Banner: opacity-only fade in/out with willChange hint. Main banner container.
export const bannerFadeInVariants = {
	initial: { opacity: 0, transition: { duration: .8, ease: defaultEasing }, willChange: "opacity, transform" },
	animate: { opacity: 1, transition: { duration: .8, ease: defaultEasing }, willChange: "opacity, transform" },
	exit: { opacity: 0, transition: { delay: .4, duration: .8, ease: defaultEasing }, willChange: "opacity, transform" }
};

// Banner load section: quick fade (0.4s) for loading/placeholder block in banner area.
export const bannerFadeInLoadSectionVariants = {
	initial: { opacity: 0, transition: { duration: .4, ease: defaultEasing }},
	animate: { opacity: 1, transition: { duration: .4, ease: defaultEasing }},
	exit: { opacity: 0, transition: { duration: .4, ease: defaultEasing }}
};

// Banner content: fade-in-up 60px with delay for children. Hero text/content in banner.
export const bannerFadeInUpVariants = {
	initial: { y: 60, opacity: 0, transition: { duration: .8, ease: defaultEasing }, willChange: "opacity, transform" },
	animate: { y: 0, opacity: 1, transition: { delayChildren: .4, duration: .8, ease: defaultEasing }, willChange: "opacity, transform" },
	exit: { y: 60, opacity: 0, transition: { duration: .8, ease: defaultEasing }, willChange: "opacity, transform" }
};

// Auth page wrapper: full-page fade in/out (0.6s). Wraps sign-in/sign-up views.
export const authPageFadeInVariants = {
	initial: { opacity: 0, transition: { duration: .6, ease: defaultEasing }},
	animate: { opacity: 1, transition: { duration: .6, ease: defaultEasing }},
	exit: { opacity: 0, transition: { duration: .6, ease: defaultEasing }}
};

// Credits block in modals: fade-in-up 60px with 0.8s delay. Cast/crew section.
export const creditsFadeInUpVariants = {
	initial: { y: 60, opacity: 0, transition: { duration: .8, ease: defaultEasing } },
	animate: { y: 0, opacity: 1, transition: { delay: .8, duration: .8, ease: defaultEasing } },
	exit: { y: 60, opacity: 0, transition: { duration: .8, ease: defaultEasing }  }
};

// Generic page transition: fade in/out with willChange. Default for route/page changes.
export const defaultPageFadeInVariants = {
	initial: { opacity: 0, transition: { duration: .6, ease: defaultEasing }, willChange: "opacity, transform" },
	animate: { opacity: 1, transition: { duration: .6, ease: defaultEasing }, willChange: "opacity, transform" },
	exit: { opacity: 0, transition: { duration: .6, ease: defaultEasing }, willChange: "opacity, transform" }
};