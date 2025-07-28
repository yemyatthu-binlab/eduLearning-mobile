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
import { useAuthStore } from "@/store/authStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, View } from "react-native";

const HeaderMenu = ({ isFromHomeScreen }: { isFromHomeScreen?: boolean }) => {
  const menuRef = React.useRef(null);
  const { signOut } = useAuthStore();
  const user = useAuthStore((state) => state.user);
  const [showAlertDialog, setShowAlertDialog] = React.useState(false);

  const handleLogout = () => {
    setShowAlertDialog(false);
    signOut();
  };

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
          {/* <MenuItem
            key="Help"
            textValue="Help"
            onPress={() => {
              router.push({
                pathname: "/webViewer",
                params: {
                  url: "https://help.coassemble.com/en/",
                  customTitle: "Help",
                },
              });
            }}
          >
            <Icon
              as={() => (
                <Ionicons
                  name="help-circle-outline"
                  size={20}
                  color={"#6b7280"}
                  className="mr-2 -ml-1"
                />
              )}
              size="sm"
              className="mr-2"
            />
            <MenuItemLabel size="sm" className="text-gray-500">
              Help
            </MenuItemLabel>
          </MenuItem> */}
          {/* <MenuSeparator /> */}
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
            onPress={() => setShowAlertDialog(true)}
          >
            <Icon
              as={() => (
                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color={"#6b7280"}
                  className="mr-2 -ml-1"
                />
              )}
              size="sm"
              className="mr-2"
            />
            <MenuItemLabel size="sm" className="text-gray-500">
              Logout
            </MenuItemLabel>
          </MenuItem>
        </Menu>
      </View>

      <AlertDialog
        isOpen={showAlertDialog}
        onClose={() => {
          setShowAlertDialog(false);
        }}
        leastDestructiveRef={React.useRef(null)}
      >
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogHeader>
            <Text bold size="lg">
              Logout
            </Text>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Text size="md">Are you sure you want to logout?</Text>
          </AlertDialogBody>
          <AlertDialogFooter>
            {/* <ButtonGroup className="flex-row flex-1">
              <Button
                variant="outline"
                action="secondary"
                onPress={() => {
                  setShowAlertDialog(false);
                }}
                className="mr-3"
              >
                <Text>Cancel</Text>
              </Button>
              <Button action="negative" onPress={handleLogout}>
                <Text className="text-white">Logout</Text>
              </Button>
            </ButtonGroup> */}
            <View className="flex-row flex-1 justify-end mt-4 mb-2 ">
              <Pressable
                className="mr-6 p-3 rounded-xl"
                onPress={() => {
                  setShowAlertDialog(false);
                }}
              >
                <Text>Cacnel</Text>
              </Pressable>
              <Pressable
                className=" bg-red-500 p-3 rounded-xl"
                onPress={handleLogout}
              >
                <Text className="text-white">Logout</Text>
              </Pressable>
            </View>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default HeaderMenu;
