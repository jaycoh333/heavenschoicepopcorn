export const siteSettings = {
  name: "Heaven's Choice Popcorn",
  shortName: "Heaven's Choice",
  slogan: "Lighten Up and Let It POP!",
  description:
    "Heaven's Choice Popcorn is about bringing lightness to the world. Like every hard kernel longs to open to its true state of fluffy, lightness we encourage the lightness of Heaven's Choice Popcorn to bring joy and laughter, fun, love, peace and delight, in every bite.",
  url: "https://heavenschoicepopcorn.com",
  email: "hello@heavenschoicepopcorn.com",
  phone: "",
  social: {
    instagram: "",
    facebook: "",
  },
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Retail Store", href: "/retail-store" },
    { label: "Events", href: "/events" },
    { label: "Wholesale", href: "/wholesale" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [
    {
      heading: "Shop",
      links: [
        { label: "All Flavors", href: "/shop" },
        { label: "Kettle Corn", href: "/shop?category=Kettle+Corn" },
        { label: "Sweet", href: "/shop?category=Sweet" },
        { label: "Cheddar", href: "/shop?category=Cheddar" },
        { label: "Spicy", href: "/shop?category=Spicy" },
      ],
    },
    {
      heading: "Visit",
      links: [
        { label: "Retail Store", href: "/retail-store" },
        { label: "Events & Pop-ups", href: "/events" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      heading: "Partner",
      links: [
        { label: "Wholesale", href: "/wholesale" },
        { label: "Weddings", href: "/events#weddings" },
        { label: "Fundraisers", href: "/events#fundraisers" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
};

export type SiteSettings = typeof siteSettings;
