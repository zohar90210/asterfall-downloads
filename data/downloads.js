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
    mirror: "https://raw.githubusercontent.com/zohar90210/asterfall-downloads/main/",  // second address of the same files
    block: 9000000,  // bytes per request; each one has its own check code
    parts: [
      { file: "downloads/0.10.0/part0.bin", size: 45000000, sha256: "5ffb936510bb5176a007a225df9996480c24c3bf5dae1177223b23d19759b632",
        blocks: ["3d5428e3aba76f24ee7e2cb2d9bca88586f7a54fe8b57407e068cc4cbfaaa289", "cf442eaa16d705abb865e274871ddc0e50560bd324abed6652e6b412a05bea59", "343d04b16edda14a545eaca19bed0e65304a71cffda9173b25e914ddc9046313", "ff93c571bcd6edfda067068da94c2bd6b3526f1aa7632c14b8c3c98531ad302e", "32d3f5fe040c1d920f731b416ba47c2a19e6212cd5f52e3fc41752c2ef4aa90b"] },
      { file: "downloads/0.10.0/part1.bin", size: 45000000, sha256: "b9b7f90dbe0f0bd0bda4ff69a77de3e328d23fcfd0cfa8adc0de059108f8683d",
        blocks: ["f21ac8ee7ef7e79c679b3aca33174c05278d1c633efa1c221fd5fb7968698ce5", "e3662ca90e307f1474ef7eede8692cb38f3926921e2c3787d5ac9536b8192958", "07506273546162ef4586672da5d42383e09936f8b3a71c110336a475ab6343f3", "8bf833c89e46aa569ef8559d6e46c7ccc617f13913363f0f0c931a5eb548f0e0", "55aadfccdb6e2960eca2ea5c26a53fd128dc8d86c374cd47215a214a0a9a9d73"] },
      { file: "downloads/0.10.0/part2.bin", size: 45000000, sha256: "2fdb4bd3ce5710de232b5e70ef9476c45f31aea77c407b0809f2d332a658e762",
        blocks: ["3b468774ca49fd170421927402a3c78b6476fb381c8d470ce28f6d73728ca27a", "754f3429e8d68e0ec2334e3b8d6e55dd477287f577662576001a3b9d539b2f29", "300a8097b8670f429825b45d7fa9a4576fd3c658e55905768f923fd2554a2a06", "31f31c467df5a6cb5c2cd1fc543c964645b8b692f1990bc3cdc4d4e88707b0e9", "f969472b47c074be6dbc770616b2f28e8330c108e633112f340c280b12bbdef9"] },
      { file: "downloads/0.10.0/part3.bin", size: 45000000, sha256: "a2f28d360721b025b1f510bb66142229faa8f8b47c000f0e4c57243928573581",
        blocks: ["2b81bf8a6ea57bdd9934cb997413268109db165f4d5ad7be84d1975cb86ca5da", "d6ad4c73e1caf79f65e0c89b9a7c932353f368c589a850983820ce6f410d57a0", "8bac8056e82d8d49fece92f919db07ff4e4708a818a143587f74aae233ecb0d5", "365905684a350e9e0d01de9f4c797fb203b6e1f14c1cc5f7dc08ea7353c7f5b5", "b1a9283cabe9b33f31a6299a8d3c99c39b204f2ad52e8a15dc48e0805c8c99cb"] },
      { file: "downloads/0.10.0/part4.bin", size: 36672990, sha256: "8668e0016e2a96e7aad3942b6264020089f22b557ab9e54cc9bc0b1c4082cc23",
        blocks: ["d96376bfce4a611de0e629934b46cb55036ae7951cba4cb924885452e94b7999", "a19426cefba9f04695c9c179708a1d456640abdb43fd079fdc22c788f6c71edf", "defdaeb8c0ce8c9eac2486615b58c18d0c47c5bf17cb339d97a9d9472c070617", "09916b3eeb05a3fe147b9e62ef0ac236d1db7bc29b4adbda5686c4d1be165b98", "5b8cbbc30579f04211a831ccee8d30ca2be6847c1a2f32122f616d9290127559"] },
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
