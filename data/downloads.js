/* ---------------------------------------------------------------
   DOWNLOADS of ECHOS OF ASTERFALL

   A download button switches on only when ALL of this is true:
     ready: true        the build is real and was tested
     version            for example "1.0.0"
     released           for example "2027-03-01"
     sizeMB             the size of the file in megabytes
     link               "https://..." (a file over 25 MB can not be stored
                        on Cloudflare Pages, so it needs another address)
     sha256             the check code of the file, 64 characters
   If one is missing, the page keeps saying "Not released yet".
   --------------------------------------------------------------- */
window.ASTERFALL_DOWNLOADS = {
  windows: {
    name: "Windows",
    ready: true,
    system: "Windows PC, 64-bit",
    version: "0.10.0",
    released: "2026-12-27",
    sizeMB: 217,
    link: "",      // still empty: paste the https:// address of the uploaded ZIP here, then the button opens
    sha256: "2c5ef6db3d3f9ab39b9bfbc5bde267156fbb14892f9c82247826bcc1faaf926e",
    note: "Prototype V10, an early test version. Single-player works. Online play is not open yet."
  },
  mac: {
    name: "Mac",
    ready: false,
    system: "",
    version: "",
    released: "",
    sizeMB: 0,
    link: "",
    sha256: "",
    note: "There is no Mac version yet. This place is ready for it."
  }
};
