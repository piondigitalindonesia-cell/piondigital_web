import { HomeOpeningTransition } from "@/components/home/home-opening-transition";
import { HomeScrollIsland } from "@/components/home/home-scroll-island";
import { HomeSections } from "@/components/home/home-sections";
import { HomeSmoothScroll } from "@/components/home/home-smooth-scroll";

const heroGallery = [
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    text: "Digital strategy",
    description: "Team workshop mapping digital strategy",
    alt: "Team workshop mapping digital strategy",
  },
  {
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85",
    text: "Brand & experience",
    description: "Brand identity materials arranged on a desk",
    alt: "Brand identity materials arranged on a desk",
  },
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    text: "Web & technology",
    description: "Developer working on a web application",
    alt: "Developer working on a web application",
  },
  {
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    text: "Content & growth",
    description: "Creative team reviewing campaign results",
    alt: "Creative team reviewing campaign results",
  },
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    text: "SEO & content",
    description: "Analytics dashboard showing website traffic trends",
    alt: "Digital analytics dashboard showing website traffic trends",
  },
];

export function HomeEditorial() {
  return (
    <HomeSmoothScroll>
      <HomeOpeningTransition galleryItems={heroGallery} />
      <HomeSections />
      <HomeScrollIsland />
    </HomeSmoothScroll>
  );
}
