export type CourseModule = {
  id: number;
  title: string;
  progress: number;
  pathName: DummyPageRoute;
};

export type TapToReveal = {
  id: number;
  title: string;
  imageUrl: string;
};

export type DummyPageRoute =
  | "/blankScreen"
  | "/tapToRevealScreen"
  | "/true-false"
  | "/multiple-choice"
  | "/multiple-choice-image"
  | "/matching-quiz"
  | "/fill-blank"
  | "/rearrange"
  | "/videoScreen";

export const courseModuleData: CourseModule[] = [
  {
    id: 1,
    title: "Unit 1: Tap To Reveal",
    progress: 0.52,
    pathName: "/tapToRevealScreen",
  },
  {
    id: 2,
    title: "Unit 2: Blank Screen",
    progress: 0.48,
    pathName: "/blankScreen",
  },
  {
    id: 3,
    title: "Unit 3: Video Screen",
    progress: 0.23,
    pathName: "/videoScreen",
  },
  {
    id: 4,
    title: "Unit 4: True / False Daily Routines",
    progress: 0,
    pathName: "/true-false",
  },
  {
    id: 5,
    title: "Unit 5: Multiple-Choice (Copy)",
    progress: 0,
    pathName: "/multiple-choice",
  },
  {
    id: 6,
    title: "Unit 6: Multiple-Choice-Image",
    progress: 0,
    pathName: "/multiple-choice-image",
  },
  {
    id: 7,
    title: "Unit 7: Matching-Quiz Career",
    progress: 0,
    pathName: "/matching-quiz",
  },
  {
    id: 8,
    title: "Unit 8: Fill In The Blank",
    progress: 0,
    pathName: "/fill-blank",
  },
  {
    id: 9,
    title: "Unit 9: Rearrange Quiz",
    progress: 0,
    pathName: "/rearrange",
  },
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

// { id: 2, title: "Unit 2: True / False Daily Routines", progress: 0.48 },
//   { id: 3, title: "Unit 3: Family Fill Blank (Copy)", progress: 0.23 },
//   { id: 4, title: "Unit 4: Multiple-Choice-Image (Copy)", progress: 0 },
//   { id: 5, title: "Unit 5: Matching-Quiz Career (Copy)", progress: 0 },
//   { id: 6, title: "Unit 6: Hobbies and Interests", progress: 0 },
//   { id: 7, title: "Unit 7: Clothing (Copy)", progress: 0 },
//   { id: 8, title: "Unit 8: Accessories and Possessions (Copy)", progress: 0 },
//   { id: 9, title: "Unit 9: Household Appliances (Copy)", progress: 0 },
