declare namespace EduLearning {
  type User = {
    id: string;
    username: string;
    name: string;
    role: string;
    status: string;
    errorLoginCount: number;
    createdAt: string;
    updatedAt: string;
  };

  type LoginResponse = {
    success: boolean;
    message: string;
    data: User;
    token: string;
  };

  type VerifyTokenResponse = {
    success: boolean;
    message: string;
    data: User;
  };

  type CourseProgress = {
    courseId: string;
    courseTitle: string;
    overallProgressPercent: number;
    overallStatus: UserCourseStatus;
    modules: ModuleProgress[];
  };

  export type UserCourseStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

  export type UserModuleStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

  export interface ModuleProgress {
    moduleId: string;
    title: string;
    type: string;
    status: UserModuleStatus;
    progressPercent: number;
    screens: ScreenProgress[];
  }

  export interface ScreenProgress {
    screenId: string;
    type: string;
    isCompleted: boolean;
  }
}
