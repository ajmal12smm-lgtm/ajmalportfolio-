/*  THIS IS THE ONLY FILE YOU NEED TO EDIT.

    ADD A VIDEO:     copy one line inside "videos", paste your YouTube link.
    REMOVE A VIDEO:  delete its line.
    REORDER:         move the line up or down. Newest first looks best.
    ADD A PAGE:      add a line to "pages", then use its id as the "page" of a video.

    Shorts and reels: add  vertical: true  to show them as tall videos.
    Videos can be Public or Unlisted on YouTube, but not Private.
*/

const SITE = {
  name:  "Ajmal Ali",
  about: "Video editor and 3D artist.",
  email: "ajmal12smm@gmail.com",
  phone: "+92 335 9043581",

  // Your CV. Put the PDF next to index.html with this exact name.
  // Leave it empty ("") to hide the Download CV button.
  cv: "cv.pdf",

  // Leave a link empty ("") and it will not show.
  links: { Instagram: "", YouTube: "", LinkedIn: "" },

  // Your intro video, as a YouTube link. It plays silently and loops.
  intro: "",

  clients: 128,

  // One page for each kind of work, in the order they show on the site.
  pages: [
    { id: "reels",       title: "Reels" },
    { id: "motion",      title: "Motion Design" },
    { id: "commercials", title: "Commercials" },
    { id: "3d",          title: "3D" },
    { id: "youtube",     title: "YouTube" },
  ],

  videos: [
    { page: "reels", title: "Reel one",   role: "Edit", year: 2026, link: "https://youtu.be/QDnsE2zlbak", vertical: true },
    { page: "reels", title: "Reel two",   role: "Edit", year: 2026, link: "", vertical: true },
    { page: "reels", title: "Reel three", role: "Edit", year: 2025, link: "", vertical: true },

    { page: "motion", title: "Motion piece one", role: "Animation", year: 2026, link: "" },
    { page: "motion", title: "Motion piece two", role: "Animation", year: 2025, link: "" },

    { page: "commercials", title: "Commercial one", role: "Edit, grade", year: 2026, link: "" },
    { page: "commercials", title: "Commercial two", role: "Edit",        year: 2025, link: "" },

    { page: "3d", title: "3D piece one", role: "Modelling, render", year: 2026, link: "" },
    { page: "3d", title: "3D piece two", role: "Animation",         year: 2025, link: "" },

    { page: "youtube", title: "YouTube video one", role: "Edit, sound", year: 2026, link: "" },
    { page: "youtube", title: "YouTube video two", role: "Edit",        year: 2025, link: "" },
  ],
};
