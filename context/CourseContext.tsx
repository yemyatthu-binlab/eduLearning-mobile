import { createContext, useContext } from "react";

type CourseContextType = {
  courseId: string;
};

export const CourseContext = createContext<CourseContextType | undefined>(
  undefined
);

export const useCourseContext = () => {
  const context = useContext(CourseContext);
  if (context === undefined) {
    return undefined
  }
  return context;
};
