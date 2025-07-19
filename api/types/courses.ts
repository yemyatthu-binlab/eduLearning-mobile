import { ImageSourcePropType } from "react-native";

export interface ICourse {
  userId: number;
  courseId: string;
  progressPercent: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  course: {
    id: string;
    title: string;
    imageUrl: string | ImageSourcePropType;
  };

  // progressPercent: number;
  // userId: string | null;
  // adminUserId: number;
  // createdAt: string;
  // updatedAt: string;
  // adminUser: {
  //   id: number;
  //   email: string;
  //   password: string;
  //   name: string;
  //   role: string;
  //   createdAt: string;
  //   updatedAt: string;
  //   status: string;
  // };
}

export interface TrackProgressParams {
  userId: string;
  payload: TrackProgressPayload;
}

interface TrackProgressPayload {
  courseId: string;
  moduleId: string;
  screenId: string;
}
