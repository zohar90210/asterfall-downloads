/* ---------------------------------------------------------------
   NEWS of ECHOS OF ASTERFALL

   To add a news post:
   1. Copy one whole block, from { to },  and paste it at the top of the list.
   2. Change the words between the quote marks.
   3. Give it a new id (small letters and - only) and today's date.
   4. Save, open news.html to check it, then upload the site folder again.

   topic:    Game updates, New features, Patch notes, Multiplayer,
             Development or Release (you can use a new one too)
   picture:  a file in the folder img, or "" for no picture
   text:     every line is a paragraph. "# Words" makes a heading.
             ["one", "two"] makes a list.
   first:    true puts this post at the top, before newer ones
   Only write about things that really exist or were really tested.
   --------------------------------------------------------------- */
window.ASTERFALL_NEWS = [
  {
    id: "first-trailer",
    first: true,
    date: "2026-12-27",
    topic: "Game updates",
    title: "The first trailer is here",
    short: "Almost a minute and a half of Asterfall. Every picture comes from the real prototype.",
    picture: "img/trailer.webp",
    pictureText: "The Fallen Guardian with burning eyes",
    text: [
      "You see the Forgotten Valley, four bosses and some of the ten powers.",
      "Nothing in it was painted for show: the pictures were filmed inside the prototype. The game is not finished, so things can still change.",
      "You find the trailer on the start page."
    ]
  },
  {
    id: "slow-connections",
    date: "2026-12-27",
    topic: "Multiplayer",
    title: "Online play, tested on a bad connection",
    short: "We made the line between two games slow and uneven on purpose, and fixed what broke.",
    picture: "img/duel-arena.webp",
    pictureText: "Two test heroes face each other on the 1v1 arena at sunset",
    text: [
      "Real internet is never perfect. So we put a slow, uneven line between two running copies of the game and played on.",
      "# What we checked",
      ["Joining, leaving and joining again", "Short cuts and 20 seconds without any connection", "A cut in the middle of a 1v1 match"],
      "# What we fixed",
      ["The game gave up too early on a slow connection. It now waits longer and tries again.", "The main menu could not read a compressed answer from the server.", "The connection speed was empty right after joining."],
      "This was a simulation on our own computers. The next step is a test between two homes over the real internet. Online play is not open yet."
    ]
  },
  {
    id: "new-lobby",
    date: "2026-12-26",
    topic: "Multiplayer",
    title: "A new lobby, and duels that explain themselves",
    short: "The old duel system was confusing. We rebuilt it around one large Play button.",
    picture: "img/city-evening.webp",
    pictureText: "The lobby city in the evening, with a pink tree in the middle of the square",
    text: [
      "The online part of the prototype has a new lobby. You choose 1v1, 2v2 or 3v3, and the game looks for a match.",
      ["Two rounds win a match", "A separate rank for every mode, from Bronze to Grandmaster", "Friend requests, parties and private matches", "A sword shop: every sword hits equally hard, so you buy a look and never an advantage"],
      "All of this runs in our test build. There is no public server yet."
    ]
  },
  {
    id: "prototype-0-9-3",
    date: "2026-12-25",
    topic: "Patch notes",
    title: "Prototype V09.3: softer faces, moving hair",
    short: "The heroes and the people of Asterfall have been redrawn.",
    picture: "img/village-day.webp",
    pictureText: "The hero in the village square of Lanternbrook in daylight",
    text: [
      ["Smoother bodies, hands, clothes and armour", "New faces, and different looks for the people of the villages", "New hairstyles, with hair that moves a little", "Softer light and colours", "Detail settings for slower computers"]
    ]
  },
  {
    id: "make-your-hero",
    date: "2026-12-25",
    topic: "New features",
    title: "Make your own hero",
    short: "A name, a face, a voice, and a teacher called Tilda.",
    picture: "img/heroes.webp",
    pictureText: "Two heroes seen from behind on a rock above the clouds",
    text: [
      "New adventures begin with your own hero: name, hair, face, clothes and voice.",
      "After that, Tilda shows you how to move, fight, block and dodge on her training yard. You can skip her lessons, and you can come back to them from the pause menu.",
      "Many houses can now be entered too."
    ]
  },
  {
    id: "first-steps",
    date: "2026-12-24",
    topic: "Development",
    title: "First steps in the Forgotten Valley",
    short: "The first playable prototype: a valley, a sword and a guardian.",
    picture: "img/valley.webp",
    pictureText: "The snow mountains of the Forgotten Valley in evening light",
    text: [
      "The Forgotten Valley was the first place we built. In the first playable prototype you could walk through it, climb the mountain, open hidden chests and meet the Forest Guardian.",
      "Since then it has grown a village, a town, a castle, and a road to the frozen north."
    ]
  }
];
