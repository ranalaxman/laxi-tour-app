import photoTourOne from "./assets/images/tour-1.jpeg";
import photoTourTwo from "./assets/images/tour-2.jpeg";
import photoTourThree from "./assets/images/tour-3.jpeg";
import photoTourFour from "./assets/images/tour-4.jpeg";
// import photoTourFive from "https://images.news18.com/ibnkhabar/uploads/2025/01/Bokaro-2-2025-01-cb9fbf9d145ccc11eca12ebf849dce29.jpeg";

export const pageLinks = [
  { id: 1, href: "#home", text: "home" },
  { id: 2, href: "#about", text: "about" },
  { id: 3, href: "#services", text: "services" },
  { id: 4, href: "#tours", text: "tours" },
];

export const socialLinks = [
  { id: "s1", href: "https://www.facebook.com", icon: "fab fa-facebook" },
  { id: "s2", href: "https://www.twitter.com", icon: "fab fa-twitter" },
  {
    id: "s3",
    href: "https://www.squarespace.com/",
    icon: "fab fa-squarespace",
  },
];

export const services = [
  {
    id: "service1",
    icon: "fas fa-wallet fa-fw",
    title: "saving money",
    textDescription:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.",
  },
  {
    id: "service2",
    icon: "fas fa-tree fa-fw",
    title: "endless hiking",
    textDescription:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.",
  },
  {
    id: "service3",
    icon: "fas fa-socks fa-fw",
    title: "amazing comfort",
    textDescription:
      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.",
  },
];

export const tours = [
  {
    id: "tour1",
    image: photoTourOne,
    title: "Tibet Adventure",
    date: "august 26th, 2020",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "china",
    days: "6",
    price: "2100",
  },
  {
    id: "tour2",
    image: photoTourTwo,
    title: "best of java",
    date: "october 1th, 2020",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "indonesia",
    days: "11",
    price: "1400",
  },
  {
    id: "tour3",
    image: photoTourThree,
    title: "explore hong kong",
    date: "september 15th, 2020",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "hong kong",
    days: "8",
    price: "5000",
  },
  {
    id: "tour4",
    image: photoTourFour,
    title: "kenya highlights",
    date: "december 5th, 2019",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "kenya",
    days: "20",
    price: "3300",
  },
  {
    id: "tour5",
    image: photoTourOne,
    title: "Hathiya pathhar",
    date: "March 20, 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "Chaube",
    days: "3",
    price: "20000",
  },
];
