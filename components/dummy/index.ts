export type CourseModule = {
  id: number;
  title: string;
  progress: number;
};

export type TapToReveal = {
  id: number;
  title: string;
  imageUrl: string;
};

export const courseModuleData: CourseModule[] = [
  {
    id: 1,
    title: "Unit 1: Cities, Countries & Nationalities (Copy)",
    progress: 0.52,
  },
  { id: 2, title: "Unit 2: Daily Routines", progress: 0.48 },
  { id: 3, title: "Unit 3: Family (Copy)", progress: 0.23 },
  { id: 4, title: "Unit 4: Describing People (Copy)", progress: 0 },
  { id: 5, title: "Unit 5: Career (Copy)", progress: 0 },
  { id: 6, title: "Unit 6: Hobbies and Interests", progress: 0 },
  { id: 7, title: "Unit 7: Clothing (Copy)", progress: 0 },
  { id: 8, title: "Unit 8: Accessories and Possessions (Copy)", progress: 0 },
  { id: 9, title: "Unit 9: Household Appliances (Copy)", progress: 0 },
];

export const TapToRevelItemData: TapToReveal[] = [
  {
    id: 1,
    title: "Brazilian - ဘရာဇီးလူမျိုး",
    imageUrl:
      "https://static.ecoach.com/uploads/unit/259982/tile/3884109/16061527e792816770e19673feba7faf0639ecb1.jpg",
  },
  {
    id: 2,
    title: "Spanish - စပိန်လူမျိုး",
    imageUrl:
      "https://static.ecoach.com/uploads/unit/259982/tile/3884109/16061527e792816770e19673feba7faf0639ecb1.jpg",
  },
  {
    id: 3,
    title: "Italian - အီတလီလူမျိုး",
    imageUrl:
      "https://static.ecoach.com/uploads/unit/259982/tile/3884109/16061527e792816770e19673feba7faf0639ecb1.jpg",
  },
  {
    id: 4,
    title: "Italian - အီတလီလူမျိုး",
    imageUrl:
      "https://static.ecoach.com/uploads/unit/259982/tile/3884109/16061527e792816770e19673feba7faf0639ecb1.jpg",
  },
];
