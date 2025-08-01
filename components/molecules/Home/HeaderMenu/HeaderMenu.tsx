import LetterAvatar from "@/components/atoms/Home/LetterAvatar/LetterAvatar";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Menu,
  MenuItem,
  MenuItemLabel,
  MenuSeparator,
} from "@/components/ui/menu";
import { Text } from "@/components/ui/text";
import { useDeleteAccount } from "@/hooks/mutation/auth.mutation";
import { useAuthStore } from "@/store/authStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

const HeaderMenu = ({ isFromHomeScreen }: { isFromHomeScreen?: boolean }) => {
  const menuRef = React.useRef(null);
  const { signOut } = useAuthStore();
  const user = useAuthStore((state) => state.user);
  const [showAlertDialog, setShowAlertDialog] = React.useState(false);
  const [dialogAction, setDialogAction] = React.useState<
    "logout" | "delete" | null
  >(null);

  const { mutate, isSuccess, isPending } = useDeleteAccount();

  useEffect(() => {
    if (isSuccess) {
      signOut();
    }
  }, [isSuccess]);

  const handleLogout = () => {
    setDialogAction(null);
    signOut();
  };

  const handleDelete = () => {
    setDialogAction(null);
    mutate();
  };

  const dialogContent = {
    logout: {
      title: "Logout",
      body: "Are you sure you want to logout?",
      confirmText: "Logout",
      onConfirm: handleLogout,
    },
    delete: {
      title: "Delete Account",
      body: "Are you sure you want to delete your account? This action is permanent and cannot be undone.",
      confirmText: "Delete",
      onConfirm: handleDelete,
    },
  };

  const currentDialog = dialogAction ? dialogContent[dialogAction] : null;

  return (
    <>
      <View>
        <Menu
          placement="top"
          offset={20}
          ref={menuRef}
          closeOnSelect={true}
          trigger={({ ...triggerProps }) => {
            return (
              <Button
                {...triggerProps}
                variant="solid"
                className="rounded-full w-[40] h-[40]"
              >
                <LetterAvatar
                  name={
                    user?.name.toUpperCase() ||
                    user?.username.toUpperCase() ||
                    "User"
                  }
                />
              </Button>
            );
          }}
          className="rounded-2xl mr-2"
        >
          <MenuItem key="Add account" disabled textValue="Add account">
            <View>
              <LetterAvatar
                name={
                  user?.name.toUpperCase() ||
                  user?.username.toUpperCase() ||
                  "User"
                }
                customClassName="w-[50] h-[50] mb-4"
              />
              <Text bold size="lg">
                {user?.name || user?.username}
              </Text>
              <Text size="sm" className="mt-[2]">
                {user?.name}
              </Text>
            </View>
          </MenuItem>
          <MenuSeparator />
          <MenuItem
            key="Privacy"
            textValue="Privacy"
            onPress={() => {
              router.push({
                pathname: "/webViewer",
                params: {
                  url: "https://learningmyanmar.com/privacy-policy",
                  customTitle: "Privacy policy",
                },
              });
            }}
          >
            <Icon
              as={() => (
                <Ionicons
                  name="shield-checkmark-outline"
                  size={15}
                  color={"#6b7280"}
                  className="mr-2"
                />
              )}
              size="sm"
              className="mr-2"
            />
            <MenuItemLabel size="sm" className="text-gray-500">
              Privacy policy
            </MenuItemLabel>
          </MenuItem>

          {isFromHomeScreen && (
            <MenuItem
              key="ChangePassword"
              textValue="Change Password"
              onPress={() => {
                router.push("/changePassword");
              }}
            >
              <Icon
                as={() => (
                  <Ionicons
                    name="pencil-outline"
                    size={13}
                    color={"#6b7280"}
                    className="mr-2"
                  />
                )}
                size="sm"
                className="mr-2"
              />
              <MenuItemLabel size="sm" className="text-gray-500">
                Change password
              </MenuItemLabel>
            </MenuItem>
          )}
          <MenuItem
            key="Logout"
            textValue="logout"
            onPress={() => setDialogAction("logout")}
          >
            <Icon
              as={() => (
                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color={"#6b7280"}
                  className="mr-3 -ml-1"
                />
              )}
              size="sm"
              className="mr-2"
            />
            <MenuItemLabel size="sm" className="text-gray-500">
              Logout
            </MenuItemLabel>
          </MenuItem>
          {isFromHomeScreen && (
            <MenuItem
              key="DeleteAcc"
              textValue="delete account"
              onPress={() => setDialogAction("delete")}
            >
              <Icon
                as={() => (
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color={"#f00"}
                    className="mr-3 -ml-1"
                  />
                )}
                size="sm"
                className="mr-2"
              />
              <MenuItemLabel size="sm" className="text-red-500">
                Delete Account
              </MenuItemLabel>
            </MenuItem>
          )}
        </Menu>
      </View>

      <AlertDialog
        isOpen={!!dialogAction}
        onClose={() => {
          setDialogAction(null);
        }}
        leastDestructiveRef={React.useRef(null)}
      >
        <AlertDialogBackdrop />
        <AlertDialogContent>
          {currentDialog && (
            <>
              <AlertDialogHeader>
                <Text bold size="lg">
                  {currentDialog.title}
                </Text>
              </AlertDialogHeader>
              <AlertDialogBody>
                <Text size="md">{currentDialog.body}</Text>
              </AlertDialogBody>
              <AlertDialogFooter>
                <View className="flex-row flex-1 justify-end mt-4 mb-2 ">
                  <Pressable
                    className="mr-6 p-3 rounded-xl"
                    onPress={() => {
                      setDialogAction(null);
                    }}
                  >
                    <Text>Cancel</Text>
                  </Pressable>
                  <Pressable
                    className=" bg-red-500 p-3 rounded-xl"
                    onPress={currentDialog.onConfirm}
                  >
                    {isPending ? (
                      <ActivityIndicator className="px-3" color={"white"} />
                    ) : (
                      <Text className="text-white">
                        {currentDialog.confirmText}
                      </Text>
                    )}
                  </Pressable>
                </View>
              </AlertDialogFooter>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default HeaderMenu;
