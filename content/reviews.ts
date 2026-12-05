// Client reviews shown on the Home page.
// The featured testimonial is a letter from Malfinis; the short reviews are
// from Ufan's Fiverr profile, quoted as written with light punctuation fixes.

import { art, type Artwork } from "./images";

export type Testimonial = {
  quote: string[];
  name: string;
  role: string;
  organisation: string;
  logo?: Artwork;
};

export type Review = {
  quote: string;
  reviewer: string;
  country: string;
  /** Out of 5. */
  rating: number;
};

export const featuredTestimonial: Testimonial = {
  quote: [
    "As the illustration partner for our climate change focused Tipping Point comic series, UFAN consistently transforms our scripts into vibrant, dynamic and engaging artwork that captures the spirit, emotion and purpose of each narrative.",
    "Their team communicates clearly, embraces feedback and delivers work that strengthens both the artistic quality and educational impact of our productions. We confidently recommend UFAN as an exceptional and dependable creative partner.",
  ],
  name: "Milton Edison Branford",
  role: "Managing and Creative Director",
  organisation: "Malfinis Film and Animation Studio Inc.",
  logo: art(
    "reviews/malfinis-logo",
    "Malfinis Film and Animation Studios Inc. logo",
  ),
};

export const reviewSource = "Client reviews on Fiverr";

export const reviews: Review[] = [
  {
    quote:
      "This is exactly the same character that has been in my imagination. Since the first pictures you’ve drawn it has looked like a masterpiece, and with the additions we added he has reached his perfect form.",
    reviewer: "nubianblak",
    country: "United States",
    rating: 5,
  },
  {
    quote: "Once again great work. Ufan has become my go-to for cover art.",
    reviewer: "yoanerd",
    country: "United States",
    rating: 5,
  },
  {
    quote:
      "These guys are great and create with excellence, efficiency and quality worthy of the same praise as established illustrators! I would recommend them for your comic/manga visions!",
    reviewer: "kshi4l",
    country: "United States",
    rating: 5,
  },
  {
    quote:
      "This is the first actual concept art of my characters in full colour. This picture helps me feel like they actually exist. There will be more work to come.",
    reviewer: "nubianblak",
    country: "United States",
    rating: 5,
  },
  {
    quote: "Very talented. Beautiful art style. Warm and professional.",
    reviewer: "gw4464",
    country: "Portugal",
    rating: 5,
  },
  {
    quote:
      "Always a pleasure working with Ufan Studio. I highly recommend them.",
    reviewer: "ojay_james",
    country: "Nigeria",
    rating: 5,
  },
];
