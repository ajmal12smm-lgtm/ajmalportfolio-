/*  THIS IS THE ONLY FILE YOU NEED TO EDIT.

    ADD A VIDEO:     copy one line inside "videos", paste a YouTube or Instagram link.
    REMOVE A VIDEO:  delete its line.
    REORDER:         move the line up or down.
    NUMBERS:         videos are numbered by themselves, 1, 2, 3, on every page.
    ADD A PAGE:      add a line to "pages", then use its id as the "page" of a video.

    Shorts and reels: add  vertical: true  so the player opens tall.
    (Every thumbnail on the site is tall, whichever shape the video is.)
    You can also add  year: 2026  to any video if you want the year shown.
    YouTube videos can be Public or Unlisted, but not Private.
    Instagram reels must be on a public account. Instagram gives no thumbnail, so
    put a picture in assets/covers and add  cover: "assets/covers/name.jpg"
*/

const SITE = {
  name:  "Ajmal Ali",
  about: "Video editor and 3D artist.",
  email: "ajmal12smm@gmail.com",
  phone: "+92 335 9043581",

  // The accent colour of the whole site, glow included.
  // Pick one: "blue", "orange", "violet", "red", "gold", "green"  or write your own, like "rgb(255,120,180)"
  color: "blue",

  // Your CV. Put the PDF next to index.html with this exact name.
  // Leave it empty ("") to hide the Download CV button.
  cv: "cv.pdf",

  // Leave a link empty ("") and it will not show.
  links: { Instagram: "", YouTube: "", LinkedIn: "" },

  // Your intro video, as a YouTube link. It plays silently and loops.
  intro: "",

  // The client counter climbs slowly from the first number to the second.
  clientsFrom: 112,
  clients: 128,

  // One page for each kind of work, in the order they show on the site.
  // "label" is the word in front of each video number.
  pages: [
    { id: "reels",       title: "Reels", label: "Reel" },
    { id: "motion",      title: "Motion Design", label: "Motion" },
    { id: "commercials", title: "Commercials", label: "Commercial" },
    { id: "3d",          title: "3D", label: "3D" },
    { id: "youtube",     title: "YouTube", label: "Video" },
  ],

  videos: [
    { page: "reels", role: "Edit", link: "https://www.instagram.com/reel/Dbls8CMI4DU/", cover: "assets/covers/reel-12.jpg" },
    { page: "reels", role: "Edit", link: "https://www.instagram.com/reel/DU5ywQ6iKVf/", cover: "assets/covers/reel-11.jpg", vertical: true },
    { page: "reels", role: "Edit", link: "https://www.instagram.com/reel/DQrZyC4iB_3/", cover: "assets/covers/reel-10.jpg", vertical: true },
    { page: "reels", role: "Edit", link: "https://www.instagram.com/reel/Dan427yIUwj/", cover: "assets/covers/reel-9.jpg" },
    { page: "reels", role: "Edit", link: "https://youtu.be/QDnsE2zlbak" },
    { page: "reels", role: "Edit, color grade", link: "https://youtu.be/Ht_ocWnAfNk", vertical: true },
    { page: "reels", role: "Edit", link: "https://youtu.be/Iu5Y6IBNG-w" },
    { page: "reels", role: "Edit", link: "https://youtu.be/rnk8sttgXmo" },
    { page: "reels", role: "Edit", link: "https://youtu.be/NLD4d7txaXI" },
    { page: "reels", role: "Edit", link: "https://youtu.be/eiBoCP19mqo" },
    { page: "reels", role: "Edit", link: "https://youtu.be/CCuZdbN7sUs", vertical: true },
    { page: "reels", role: "Edit", link: "https://youtu.be/wh79ANcx4XE", vertical: true },

    { page: "motion", role: "Animation", link: "https://youtu.be/spvJluWMs-0", vertical: true },
    { page: "motion", role: "Animation", link: "https://youtu.be/MATcfEkKXFw", vertical: true },
    { page: "motion", role: "Animation", link: "https://youtu.be/ecShBVddr4k", vertical: true },

    { page: "commercials", role: "Edit", link: "https://youtu.be/B29ekBr2O-k" },
    { page: "commercials", role: "Edit", link: "https://youtu.be/Z27vQ5jzd_k", vertical: true },
    { page: "commercials", role: "Edit", link: "https://youtu.be/pDWJqzEDk_Y", vertical: true },
    { page: "commercials", role: "Edit", link: "https://youtu.be/mz0wLyRwmyg", vertical: true },
    { page: "commercials", role: "Edit", link: "https://youtu.be/6GoNGsp39qU" },
    // This one is Private on YouTube. Make it Public or Unlisted, then remove the two slashes:
    // { page: "commercials", role: "Edit", link: "https://youtu.be/9fdTo6FG5Pw", vertical: true },

    { page: "3d", role: "3D", link: "https://www.instagram.com/reel/C131jvkoldX/", cover: "assets/covers/3d-mountains.jpg" },
    { page: "3d", role: "3D", link: "https://www.instagram.com/reel/C7jd_vKNxEJ/", cover: "assets/covers/3d-interior.jpg" },
    { page: "3d", role: "3D", link: "https://www.instagram.com/reel/DA6WukPOnYq/", cover: "assets/covers/3d-designing.jpg", vertical: true },
    { page: "3d", role: "3D", link: "https://www.instagram.com/reel/C13ypPTIjqv/", cover: "assets/covers/3d-car.jpg" },

    // To add a YouTube page video, remove the two slashes and paste your link:
    // { page: "youtube", role: "Edit", link: "" },
  ],
};
