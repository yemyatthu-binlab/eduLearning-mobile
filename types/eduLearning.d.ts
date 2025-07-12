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
}
