export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  fullDescription: string;
  image: string;
  gallery: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Roasted Peri-Peri Cashews",
    price: "₹499",
    description: "Handpicked premium cashews roasted with authentic African Peri-Peri spices.",
    fullDescription: "Our signature Roasted Peri-Peri Cashews are a celebration of spice and crunch. We carefully select the largest, most premium cashews and slow-roast them to perfection before tossing them in a secret blend of African bird's eye chili and aromatic herbs. Perfect for those who crave a sophisticated kick with their snack.",
    image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
    ]
  },
  {
    id: "2",
    name: "Classic Salted Harmony",
    price: "₹449",
    description: "The timeless elegance of Himalayan pink salt meeting perfectly toasted buttery cashews.",
    fullDescription: "Sometimes, simplicity is the ultimate luxury. Our Classic Salted Harmony uses only two ingredients: the finest jumbo cashews and hand-harvested Himalayan pink salt. The salt enhances the natural buttery sweetness of the cashews, creating a perfectly balanced snack that never goes out of style.",
    image: "https://plus.unsplash.com/premium_photo-1726768985970-dde12087d972?q=80&w=1123&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    gallery: [
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1729514256038-c489695f4d79?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FzaGV3fGVufDB8fDB8fHww"
    ]
  },
  {
    id: "3",
    name: "Smoked Barbeque Bliss",
    price: "₹499",
    description: "Slow-roasted cashews infused with deep woody smoke and a hint of sweet paprika.",
    fullDescription: "Experience the deep, rich flavors of a backyard smokehouse. These cashews are infused with natural hickory smoke and dusted with premium Spanish paprika and organic brown sugar. The result is a complex, savory-meets-sweet profile that pairs perfectly with your favorite evening beverage.",
    image: "https://media.istockphoto.com/id/1165647109/photo/cashew-nut-in-bowl.webp?a=1&b=1&s=612x612&w=0&k=20&c=cviwH_AJyYMkjN9o8APlVIebASehgm4R841WLXNIc7w=",
    gallery: [
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1726771517475-e7acdd34cd8a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FzaGV3fGVufDB8fDB8fHww"
    ]
  },
  {
    id: "4",
    name: "Honey Glazed Royale",
    price: "₹529",
    description: "Premium cashews coated in small-batch wildflower honey with a delicate crunch.",
    fullDescription: "Indulge in the golden sweetness of our Honey Glazed Royale. We coat each cashew in a thin lacquer of small-batch wildflower honey, then gently bake them until they reach a delicate, brittle-like crunch. It's the perfect guilt-free treat for those who appreciate natural sweetness and superior texture.",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&q=80&w=800&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800&h=800"
    ]
  },
  {
    id: "5",
    name: "Creamy Cheese & Herb",
    price: "₹479",
    description: "A decadent blend of aged cheddar and Mediterranean herbs.",
    fullDescription: "Sophistication in every bite. Our Creamy Cheese & Herb cashews are dusted with a premium aged cheddar powder and a selection of Mediterranean herbs including rosemary and thyme. The creamy, savory profile is reminiscent of a fine cheese board, reimagined as a convenient on-the-go snack.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800&h=800",
      "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800&h=800"
    ]
  }
];
