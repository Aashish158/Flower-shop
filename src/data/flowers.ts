export interface BouquetItem {
  id: string;
  name: string;
  titleHtml?: { main: string; mutedTail?: string };
  price: number;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  mediaClass: string;
  favPosClass: string;
  tags: string;
}

export interface OccasionItem {
  id: string;
  name: string;
  price: number;
  description: string;
  mainImage: string;
  mainAlt: string;
  sideImage: string;
  sideAlt: string;
}

export interface SeasonalItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  arrowIcon: string;
  arrowWidth: number;
  arrowHeight: number;
  isAutumn?: boolean;
}

export interface FestivalItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  favPosClass: string;
  isTall?: boolean;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const BOUQUETS: BouquetItem[] = [
  {
    id: "lily-bouquet",
    name: "lily Bouquet",
    price: 3500,
    description: "Elegant white lilies, wrapped with love.",
    image: "/images/Group 16.png",
    alt: "lily Bouquet wrapped in kraft paper with brown ribbon",
    width: 415,
    height: 519,
    mediaClass: "media-lily",
    favPosClass: "fav-pos-lily",
    tags: "lily white bouquet love",
  },
  {
    id: "rose-bouquet",
    name: "Rose Bouquet",
    price: 2500,
    description: "Fresh roses to express love and affection.",
    image: "/images/image 23.png",
    alt: "Fresh red Rose Bouquet wrapped in neutral paper",
    width: 346,
    height: 519,
    mediaClass: "media-rose",
    favPosClass: "fav-pos-rose",
    tags: "rose red love affection bouquet",
  },
  {
    id: "tulip-bouquet",
    name: "Tulip Bouquet",
    price: 4000,
    description: "Delicate tulips for a touch of elegance.",
    image: "/assets/image-22.png",
    alt: "Delicate white Tulip Bouquet in warm sunlight",
    width: 389,
    height: 519,
    mediaClass: "media-tulip",
    favPosClass: "fav-pos-tulip",
    tags: "tulip white elegance bouquet",
  },
  {
    id: "rose-lily-bouquet",
    name: "Rose & lily Bouquet",
    price: 5000,
    description: "A beautiful blend of romance and grace.",
    image: "/images/Group 45.png",
    alt: "Rose and lily bouquet wrapped in black paper with crimson ribbon",
    width: 400,
    height: 501,
    mediaClass: "media-roselily",
    favPosClass: "fav-pos-roselily",
    tags: "rose lily romance black wrap bouquet",
  },
  {
    id: "sunflower-bouquet",
    name: "Sunflower Bouquet",
    price: 5000,
    description: "A beautiful blend of romance and grace.",
    image: "/images/Group 46.png",
    alt: "Arched Sunflower Bouquet wrapped in champagne paper",
    width: 361,
    height: 491,
    mediaClass: "media-sunflower",
    favPosClass: "fav-pos-sunflower",
    tags: "sunflower yellow bright bouquet",
  },
  {
    id: "chrysanthemum-bouquet",
    name: "Red chrysanthemum Bouquet",
    titleHtml: { main: "Red chrysanthemum", mutedTail: "Bouquet" },
    price: 3000,
    description: "Bold red blooms to express passion and grace.",
    image: "/images/Group 47.png",
    alt: "Red chrysanthemum bouquet wrapped in rich crimson paper",
    width: 393,
    height: 494,
    mediaClass: "media-chrysanthemum",
    favPosClass: "fav-pos-chrysanthemum",
    tags: "red chrysanthemum passion bouquet",
  },
  {
    id: "mixed-flower-bouquet",
    name: "Mixed Flower Bouquet",
    price: 4500,
    description: "A cheerful mix of colorful seasonal blooms.",
    image: "/images/Group 54.png",
    alt: "Colorful Mixed Flower Bouquet with lilies, sunflowers, and hydrangeas",
    width: 400,
    height: 445,
    mediaClass: "media-mixed",
    favPosClass: "fav-pos-mixed",
    tags: "mixed seasonal colorful sunflower lily bouquet",
  },
  {
    id: "pink-gerbera-bouquet",
    name: "Pink Gerbera Bouquet",
    price: 4000,
    description: "Soft pink gerberas for a sweet, lovely touch.",
    image: "/images/Group 55.png",
    alt: "Pink Gerbera Bouquet with pastel ribbon",
    width: 369,
    height: 445,
    mediaClass: "media-gerbera",
    favPosClass: "fav-pos-gerbera",
    tags: "pink gerbera daisy sweet bouquet",
  },
  {
    id: "chamomile-bouquet",
    name: "Chamomile Bouquet",
    price: 5000,
    description: "Delicate chamomile flowers for a calm, fresh feel.",
    image: "/images/Group 56.png",
    alt: "Chamomile Bouquet wrapped in sheer cream ribbon",
    width: 402,
    height: 445,
    mediaClass: "media-chamomile",
    favPosClass: "fav-pos-chamomile",
    tags: "chamomile daisy calm fresh white bouquet",
  },
];

export const OCCASIONS: OccasionItem[] = [
  {
    id: "anniversary",
    name: "Anniversary",
    price: 4500,
    description: "Celebrate love with timeless roses.",
    mainImage: "/images/image 68.png",
    mainAlt: "Romantic dinner table with Happy Anniversary red rose bouquet",
    sideImage: "/images/image 73.png",
    sideAlt: "Wrapped red rose bouquet",
  },
  {
    id: "birthday",
    name: "Birthday",
    price: 4000,
    description: "Make their special day bloom.",
    mainImage: "/images/image 70.png",
    mainAlt: "Birthday celebration table with pastel rose bouquet",
    sideImage: "/images/image 71.png",
    sideAlt: "Wrapped pastel rose bouquet",
  },
];

export const SEASONAL_COLLECTIONS: SeasonalItem[] = [
  {
    id: "spring",
    name: "Spring Collection",
    price: 4500,
    description: "Fresh daffodils and delicate pastel blooms.",
    image: "/images/image 84.png",
    alt: "Spring Collection pastel bouquet",
    width: 304,
    height: 323,
    arrowIcon: "/assets/icon-btn-arrow-spring.svg",
    arrowWidth: 29,
    arrowHeight: 31,
  },
  {
    id: "summer",
    name: "Summer Collection",
    price: 4500,
    description: "Bright sunflowers and  gerberas.",
    image: "/images/image 85.png",
    alt: "Summer Collection orange lilies and roses in vase",
    width: 290,
    height: 323,
    arrowIcon: "/assets/icon-btn-arrow-summer.svg",
    arrowWidth: 31,
    arrowHeight: 31,
  },
  {
    id: "autumn",
    name: "Autumn Collection",
    price: 4500,
    description: "Warm and rich seasonal arrangements.",
    image: "/images/image 86.png",
    alt: "Autumn Collection red poinsettia and berry vase arrangement",
    width: 258,
    height: 320,
    arrowIcon: "/assets/icon-btn-arrow-autumn.svg",
    arrowWidth: 31,
    arrowHeight: 31,
    isAutumn: true,
  },
  {
    id: "winter",
    name: "Winter Collection",
    price: 4500,
    description: "cozy seasonal arrangements.",
    image: "/images/image 83.png",
    alt: "Winter Collection vibrant seasonal arrangement in glass vase",
    width: 324,
    height: 323,
    arrowIcon: "/assets/icon-btn-arrow-winter.svg",
    arrowWidth: 30,
    arrowHeight: 31,
  },
];

export const FESTIVAL_ITEMS: FestivalItem[] = [
  {
    id: "marigold",
    name: "Marigold",
    price: 200,
    unit: "per basket",
    image: "/images/Group 67.png",
    alt: "Basket of fresh orange Marigold blooms",
    width: 348,
    height: 409,
    favPosClass: "fav-pos-marigold",
  },
  {
    id: "globe-amaranth",
    name: "Globe amaranth",
    price: 400,
    unit: "per basket",
    image: "/images/Group 68.png",
    alt: "Basket of purple Globe amaranth blooms",
    width: 348,
    height: 417,
    favPosClass: "fav-pos-amaranth",
    isTall: true,
  },
  {
    id: "jasmine",
    name: "Jasmine",
    price: 500,
    unit: "per basket",
    image: "/images/Group 69.png",
    alt: "Basket of fragrant white Jasmine blooms",
    width: 348,
    height: 409,
    favPosClass: "fav-pos-jasmine",
  },
];

export const INSTAGRAM_GALLERY: GalleryPhoto[] = [
  {
    id: "insta-1",
    image: "/images/image 77.png",
    alt: "Colorful floral arrangement in cream ceramic vase",
    width: 282,
    height: 377,
  },
  {
    id: "insta-2",
    image: "/images/image 87.png",
    alt: "Florist arranging blush pink roses in shop",
    width: 251,
    height: 377,
  },
  {
    id: "insta-3",
    image: "/images/image 88.png",
    alt: "Blush pink wrapping paper and satin ribbon on workbench",
    width: 212,
    height: 377,
  },
  {
    id: "insta-4",
    image: "/images/image 89.png",
    alt: "Hand-tied peach and blush rose bouquet",
    width: 263,
    height: 377,
  },
  {
    id: "insta-5",
    image: "/images/image 90.png",
    alt: "Fresh pink and cream roses with floral shears on stone table",
    width: 247,
    height: 377,
  },
];
