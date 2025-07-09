import { ImageSourcePropType } from "react-native";

export interface ICourse {
  id: string;
  title: string;
  imageUrl: string | ImageSourcePropType;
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
