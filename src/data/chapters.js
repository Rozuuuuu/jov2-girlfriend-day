/**
 * The guided sequence, in order.
 *
 * `photos` are filenames in /public/photos. Each chapter holds one message,
 * grouped the way the photos were shot. A `pairing` chapter shows its whole
 * set side by side; otherwise the show walks forward through the photos, one
 * per line, so every shot gets its own moment.
 */
export const chapters = [
  {
    id: "hello-again",
    photos: ["1.jpg", "2.jpg", "3.jpg"],
    heading: "One year with you",
    lines: [
      "Hi My Love, it's been a year since we've first met.",
      "I still remember those days na mag english2 ta hahaha.",
      "Then mangaon sa MCDO mga midnight na hapit — ambot ngano ing-ato man ta orasa mang laag intawon. Pero lingaw baya, ang vibes murag kita ray halos tawo sa kalibutan tungod sa kamingaw.",
    ],
  },
  {
    id: "tita-wawa",
    photos: ["4.jpg", "5.jpg"],
    pairing: true,
    heading: "Tita Wawa's place",
    lines: [
      "Kahinumdom ka atong ge dala ko nimo ila Tita Wawa nimo for the first time?",
    ],
  },
  {
    id: "shubie",
    photos: ["6.jpg", "7.jpg"],
    heading: "Even Shubie noticed",
    lines: [
      "Murag lain pag tinan-awan ni Shubie nako aria oh 🤣",
      "Then nang-laag2 ta, nalingaw judd ko kaayo atoh — adto pako ka laag sa Tagbi og taman.",
    ],
  },
  {
    id: "dauis",
    photos: ["8.jpg", "9.jpg"],
    pairing: true,
    heading: "Dauis, November 15",
    lines: [
      "And then... this spot is our anniversary place — ari atong first kiss muahaha. November 15, adto sa Dauis.",
    ],
  },
  {
    id: "anywhere",
    photos: ["10.jpg", "11.jpg"],
    heading: "Anywhere we end up",
    lines: [
      "Then after ana, bisan asa nata abot tungod sa kalaagan. Hahah ag karne na wala na hipos kadtong ni adto tag Dagohoy Byyy.",
      "Thank you kaayo, My Asukal, for making my everyday fun and unforgettable.",
    ],
  },
  {
    id: "crazy",
    photos: ["12.jpg", "13.jpg"],
    pairing: true,
    heading: "All our crazy",
    lines: [
      "Thank you sa tanang laag nato og crazyshts na nabuhat (can't wait for more sa future 😉).",
    ],
  },
  {
    id: "blessed",
    photos: ["14.jpg", "15.jpg"],
    heading: "Truly blessed",
    lines: [
      "Baby, I can't thank you enough. I'm truly blessed to have you in my life every day.",
      "Thank you.",
    ],
  },
  {
    id: "closer-to-him",
    photos: ["16.jpg", "17.jpg"],
    pairing: true,
    heading: "Closer to Him",
    lines: [
      "For making my relationship to God even closer.",
    ],
  },
  {
    id: "across-the-table",
    photos: ["18.jpg", "19.jpg"],
    pairing: true,
    heading: "Across the table",
    lines: [
      "For turning simple meals into sweet memories, just by being across the table.",
    ],
  },
  {
    id: "favorite-person",
    photos: ["20.jpg", "21.jpg"],
    heading: "My favorite person",
    lines: [
      "To the one who guides my heart and holds it — my mentor, my partner, and my favorite person.",
      "(AJ's Review Center for the win.)",
    ],
  },
  {
    id: "past-infinity",
    photos: ["22.jpg", "23.jpg"],
    heading: "Past infinity",
    lines: [
      "My love for you reaches past infinity, My Asukal. You are the first and only one to claim my heart, my body, and my soul.",
      "My story began with you, and it ends with you. I love you beyond alpha ultra omega intergalactic supreme whole multiversional type sht.",
    ],
  },
  {
    id: "you-and-me",
    photos: ["24.jpg", "25.jpg"],
    heading: "You & me",
    lines: [
      "Happy Girlfriend's Day, My Love. ❤️",
      "I love you.",
    ],
  },
];
