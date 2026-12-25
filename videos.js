/*  THIS IS THE ONLY FILE YOU NEED TO EDIT.

    ADD A VIDEO:     copy one line inside "videos", paste your YouTube link.
    REMOVE A VIDEO:  delete its line.
    REORDER:         move the line up or down. Newest first looks best.
    ADD A PAGE:      add a line to "pages", then use its id as the "page" of a video.

    Shorts and reels: add  vertical: true  to show them as tall videos.
    You can also add  year: 2026  to any video if you want the year shown.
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
    { page: "reels", title: "Reel 1", role: "Edit", link: "https://youtu.be/wh79ANcx4XE", vertical: true },
    { page: "reels", title: "Reel 2", role: "Edit", link: "https://youtu.be/QDnsE2zlbak" },
    { page: "reels", title: "Reel 3", role: "Edit", link: "https://youtu.be/Iu5Y6IBNG-w" },
    { page: "reels", title: "Reel 4", role: "Edit", link: "https://youtu.be/NLD4d7txaXI" },
    { page: "reels", title: "Reel 5", role: "Edit", link: "https://youtu.be/rnk8sttgXmo" },
    { page: "reels", title: "Reel 6", role: "Edit", link: "https://youtu.be/eiBoCP19mqo" },
    { page: "reels", title: "Reel 7", role: "Edit, color grade", link: "https://youtu.be/Ht_ocWnAfNk", vertical: true },
    { page: "reels", title: "Reel 8", role: "Edit", link: "https://youtu.be/CCuZdbN7sUs", vertical: true },

    { page: "motion", title: "Motion design 1", role: "Animation", link: "https://youtu.be/spvJluWMs-0", vertical: true },
    { page: "motion", title: "Motion design 2", role: "Animation", link: "https://youtu.be/MATcfEkKXFw", vertical: true },
    { page: "motion", title: "Motion design 3", role: "Animation", link: "https://youtu.be/ecShBVddr4k", vertical: true },

    // Copy one of these, remove the two slashes, and paste your link:
    // { page: "commercials", title: "Title here", role: "Edit", link: "" },
    // { page: "3d", title: "Title here", role: "Modelling, render", link: "" },
    // { page: "youtube", title: "Title here", role: "Edit", link: "" },
  ],
};
