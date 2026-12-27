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
    link: "",      // not needed: the page joins the pieces below into one ZIP
    file: "Echoes_of_Asterfall_0.10.0_Windows.zip",
    parts: [
      { file: "downloads/0.10.0/part0.bin", size: 45000000, sha256: "5ffb936510bb5176a007a225df9996480c24c3bf5dae1177223b23d19759b632" },
      { file: "downloads/0.10.0/part1.bin", size: 45000000, sha256: "b9b7f90dbe0f0bd0bda4ff69a77de3e328d23fcfd0cfa8adc0de059108f8683d" },
      { file: "downloads/0.10.0/part2.bin", size: 45000000, sha256: "2fdb4bd3ce5710de232b5e70ef9476c45f31aea77c407b0809f2d332a658e762" },
      { file: "downloads/0.10.0/part3.bin", size: 45000000, sha256: "a2f28d360721b025b1f510bb66142229faa8f8b47c000f0e4c57243928573581" },
      { file: "downloads/0.10.0/part4.bin", size: 36672990, sha256: "8668e0016e2a96e7aad3942b6264020089f22b557ab9e54cc9bc0b1c4082cc23" },
    ],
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
