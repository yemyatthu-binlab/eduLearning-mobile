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
  | "/coverScreen"
  | "/documentScreen"
  | "/flashcardScreen"
  | "/springyListScreen"
  | "/slideshowScreen"
  | "/accordianScreen"
  | "/rearrange"
  | "/videoScreen"
  | "/vocabLesson"
  | "/speakingLesson";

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
    title: "Unit 4: Flashcard Screen",
    progress: 0,
    pathName: "/flashcardScreen",
  },
  {
    id: 5,
    title: "Unit 5: Cover Screen",
    progress: 0,
    pathName: "/coverScreen",
  },
  {
    id: 6,
    title: "Unit 6: Slideshow Screen",
    progress: 0.42,
    pathName: "/slideshowScreen",
  },
  {
    id: 7,
    title: "Unit 7: Accordian Screen",
    progress: 0.42,
    pathName: "/accordianScreen",
  },
  {
    id: 8,
    title: "Unit 8: Springy List Screen",
    progress: 0.42,
    pathName: "/springyListScreen",
  },
  {
    id: 9,
    title: "Unit 9: True / False Daily Routines",
    progress: 0,
    pathName: "/true-false",
  },
  {
    id: 10,
    title: "Unit 10: Multiple-Choice",
    progress: 0,
    pathName: "/multiple-choice",
  },
  {
    id: 11,
    title: "Unit 11: Multiple-Choice-Image",
    progress: 0,
    pathName: "/multiple-choice-image",
  },
  {
    id: 12,
    title: "Unit 12: Matching-Quiz Career",
    progress: 0,
    pathName: "/matching-quiz",
  },
  {
    id: 13,
    title: "Unit 13: Fill In The Blank",
    progress: 0,
    pathName: "/fill-blank",
  },
  {
    id: 14,
    title: "Unit 14: Rearrange Quiz",
    progress: 0,
    pathName: "/rearrange",
  },
  {
    id: 15,
    title: "Unit 15: Vocab Lesson",
    progress: 0,
    pathName: "/vocabLesson",
  },
  {
    id: 16,
    title: "Unit 16: Speaking Lesson",
    progress: 0,
    pathName: "/speakingLesson",
  },
];

export const TapToRevelItemData: TapToReveal[] = [
  {
    id: 1,
    title: "Brazilian - ဘရာဇီးလူမျိုး",
    imageUrl: require("@/assets/images/brazillian.jpg"),
  },
  {
    id: 2,
    title: "Spanish - စပိန်လူမျိုး",
    imageUrl: require("@/assets/images/spanish.jpg"),
  },
  {
    id: 3,
    title: "Italian - အီတလီလူမျိုး",
    imageUrl: require("@/assets/images/french.jpg"),
  },
  {
    id: 4,
    title: "Italian - အီတလီလူမျိုး",
    imageUrl: require("@/assets/images/egyptian.jpg"),
  },
];
