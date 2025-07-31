export interface IModule {
  id: string;
  courseId: string;
  title: string;
  desc: string | null;
  sorting: number | null;
  type: "LESSON" | string;
  course: ICourseInModules;
  screens: IScreen[];
}

export interface IScreenNavProp {
  onNext: () => void;
  nextScreenTitle: string;
  isLastScreen: boolean;
}

export interface ICourseInModules {
  id: string;
  title: string;
  imageUrl: string;
  progressPercent: number;
  userId: string | null;
  adminUserId: number;
}

type ScreenType =
  | "COVER"
  | "BLANK"
  | "VIDEO"
  | "SLIDESHOW"
  | "DOCUMENT"
  | "QUIZ"
  | "ACCORDION"
  | "SPRINGLIST"
  | "FLASHCARD"
  | "VOCLESSONPHOTO"
  | "VOCLESSONLIST";

export interface IScreen {
  id: string;
  moduleId: string;
  type: ScreenType;
  vocLessonPhoto?: VocLessonPhoto[];
  vocLessonList?: VocLessonList[];
  blank?: Blank[];
  accordion?: IAccordion[];
  flashCard?: FlashCard[];
  springList?: SpringList[];
  questions?: QuizScreen[];
  cover?: Cover[];
  video?: Video[];
  slideShow?: SlideShow[];
  document?: IDocument[];
}

export interface IAccordion {
  id: number;
  screenId: string;
  title?: string;
  desc?: string;
  audioLink?: string;
  items?: IAccordionItem[];
}

export interface IAccordionItem {
  id: number;
  accordionScreenId: number;
  title: string;
  desc: string;
}

export interface VocLessonList {
  id: number;
  screenId: string;
  desc?: string;
  title: string;
  audioLink: string;
  items: VocLessonListItem[];
}

export interface VocLessonListItem {
  id: number;
  vocLessonPhotoId: number;
  english: string;
  transliteration: string;
  myanmar: string;
}

export interface VocLessonPhoto {
  id: number;
  screenId: string;
  desc?: string;
  title: string;
  audioLink: string;
  items: VocLessonPhotoItem[];
}

export interface VocLessonList {
  id: number;
  screenId: string;
  desc?: string;
  title: string;
  audioLink: string;
  items: VocLessonListItem[];
}

export interface IDocument {
  id: number;
  screenId: string;
  title: string;
  desc: string | null;
  filePath: string;
}

export interface VocLessonPhotoItem {
  id: number;
  vocLessonPhotoId: number;
  english: string;
  transliteration: string;
  myanmar: string;
  imagePath: string;
}
export interface VocLessonListItem {
  id: number;
  vocLessonListId: number;
  english: string;
  transliteration: string;
  myanmar: string;
}

export interface Blank {
  id: number;
  screenId: string;
  title: string;
  desc: string;
}

export interface Cover {
  id: number;
  screenId: string;
  title: string;
  desc: string | null;
  learningHours: string;
  learningMinutes: string;
  imageUrl: string;
}

export interface FlashCard {
  id: number;
  screenId: string;
  title: string;
  desc: string | null;
  items: FlashCardItem[];
}

export interface FlashCardItem {
  id: number;
  flashCardScreenId: number;
  title: string;
  desc: string;
  backDescription: string;
  content: string | null;
  imagePath: string | null;
}

export interface SpringList {
  id: number;
  screenId: string;
  title: string;
  desc: string;
  audioLink?: string;
  items: SpringListItem[];
}

export interface SpringListItem {
  id: number;
  springListScreenId: number;
  title: string;
  desc: string;
  imageUrl?: string;
}

export interface SlideShow {
  id: number;
  screenId: string;
  title: string;
  audioLink?: string;
  desc: string | null;
  images: SlideShowImages[];
}

export interface SlideShowImages {
  id: string;
  slideShowScreenId: string;
  title: string;
  desc: string;
  imagePath: string;
}

export interface Video {
  id: number;
  screenId: string;
  title: string;
  desc: string | null;
  clips: VideoItem[];
}

export interface VideoItem {
  id: string;
  videoScreenId: string;
  title: string;
  desc: string;
  videoPath: string;
}

export interface QuizScreen {
  id: number;
  screenId: string;
  title: string;
  desc: string;
  questions: Question[];
}

export interface Question {
  id: string;
  screenId: string;
  type: string;
  sorting: number;
  trueFalseQuestion?: ITrueFalseQuestion;
  multipleChoiceQuestion?: IMultipleChoiceQuestion;
  imageChoiceQuestion?: IImageChoiceQuestion;
  fillInTheBlankQuestion?: IFillInTheBlankQuestion;
  fillInTheBlankImageQuestion?: IFillInTheBlankQuestion;
  matchingQuizQuestion?: MatchingQuizQuestion;
  rearrangeQuestion?: RearrangeQuestion;
}

export interface IFillInTheBlankQuestion {
  id: number;
  questionId: string;
  title: string;
  correctAnswer: string;
}

export interface IFillInTheBlankImageQuestion {
  id: number;
  questionId: string;
  title: string;
  imageUrl: string;
  correctAnswer: string;
}

export interface ITrueFalseQuestion {
  id: number;
  questionId: string;
  title: string;
  isCorrect: boolean;
}

export interface IImageChoiceOption {
  isCorrect: boolean;
  imageUrl: string;
}

export interface IImageChoiceQuestion {
  id: number;
  questionId: string;
  title: string;
  options: IImageChoiceOption[];
}

export interface IMultipleChoiceOption {
  isCorrect: boolean;
  optionText: string;
}

export interface IMultipleChoiceQuestion {
  id: number;
  questionId: string;
  title: string;
  options: IMultipleChoiceOption[];
}

export interface MatchingQuizQuestion {
  id: number;
  questionId: string;
  title: string;
  leftOptions: MatchingOption[];
  rightOptions: MatchingOption[];
  correctPairs: MatchingPair[];
}

export interface MatchingOption {
  id: number;
  matchingQuizQuestionId: number;
  value: string;
  text: string;
}

export interface MatchingPair {
  id: number;
  matchingQuizQuestionId: number;
  leftValue: string;
  rightValue: string;
}

export interface RearrangeQuestion {
  id: number;
  questionId: string;
  title: string;
  prompt: string;
  slots: number;
  words: RearrangeWord[];
  correctOrder: RearrangeCorrectOrder[];
}

export interface RearrangeWord {
  id: number;
  rearrangeQuestionId: number;
  rearrangeId: string;
  text: string;
  roman: string;
}

export interface RearrangeCorrectOrder {
  id: number;
  rearrangeQuestionId: number;
  order: number;
  rearrangeId: string;
  text: string;
}
