export type CourseModule = {
  id: number;
  title: string;
  progress: number;
};

export const courseModuleData: CourseModule[] = [
  {
    id: 1,
    title: "Unit 1: Multiple Choice, Countries & Nationalities (Copy)",
    progress: 0.52,
  },
  { id: 2, title: "Unit 2: True / False Daily Routines", progress: 0.48 },
  { id: 3, title: "Unit 3: Family Fill Blank (Copy)", progress: 0.23 },
  { id: 4, title: "Unit 4: Multiple-Choice-Image (Copy)", progress: 0 },
  { id: 5, title: "Unit 5: Matching-Quiz Career (Copy)", progress: 0 },
  { id: 6, title: "Unit 6: Hobbies and Interests", progress: 0 },
  { id: 7, title: "Unit 7: Clothing (Copy)", progress: 0 },
  { id: 8, title: "Unit 8: Accessories and Possessions (Copy)", progress: 0 },
  { id: 9, title: "Unit 9: Household Appliances (Copy)", progress: 0 },
];
