/**
 * The guided sequence, in order.
 *
 * `photos` are filenames in /public/photos. Each chapter holds one message,
 * grouped the way the photos were shot.
 */
export const chapters = [
  {
    id: "thank-you",
    photos: ["1.jpg", "2.jpg"],
    heading: "Thank you",
    lines: [
      "Late night walks and shadow talks.",
      "I keep saying thank you and it never covers it. You stayed when I was hard to stay with. You still do. Love youuu",
      "Laguma naku ari eyy when kaya ulit hehe",
    ],
  },
  {
    id: "masquerade",
    photos: ["3.jpg", "4.jpg"],
    heading: "The night of the masquerade",
    lines: [
      "Gwapa kaayo akong crushycakes aria.",
      "Your sash said Most Enchanting. The room had already figured that out.",
      "Of all the nights we've had, that's the one I'd live again first.",
    ],
  },
  {
    id: "graduation",
    photos: ["5.jpg", "6.jpg", "7.jpg"],
    heading: "You were there",
    lines: [
      "You reached up and fixed my cap before the photo. You fix things before anyone notices. Especially kung bati ako buhok imo jud ko ingnan.",
      "I walked out of USPF holding a folder and the only thing I wanted was to find you in the crowd.",
      "Thank you for being there and making it a day I can't forget. Di jud ni naku malimtan and thank you sa Gift alsoooo.",
    ],
  },
  {
    id: "so-cute",
    photos: ["8.jpg", "9.jpg", "10.jpg", "11.jpg"],
    heading: "Look at you",
    lines: [
      "Cutetaaa jud nimo ari part oyyy <3",
      "huhuhu",
      "Why so pretty mn eyyy",
      "You're so cute it's unfair. And pretty in a way that doesn't need the good lighting.",
    ],
  },
  {
    id: "one-year",
    photos: ["12.jpg", "13.jpg"],
    // Both shots stay on screen together for the whole chapter, so the year
    // between them can actually be compared.
    pairing: true,
    heading: "One year apart",
    lines: [
      "Same two people, twelve months between them.",
      "In the first, your eyes are closed against my shoulder in a field of white roses. In the second, you're holding on like you've stopped worrying I'll go somewhere.",
      "Look how far we've come. Same hands, steadier now. Same us, surer.",
      "Happy GIRLfriend's Day, DAIIIIII.❤️💛💜🤍🖤",
    ],
  },
];
