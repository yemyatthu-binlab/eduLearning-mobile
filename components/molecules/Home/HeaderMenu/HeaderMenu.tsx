import LetterAvatar from "@/components/atoms/Home/LetterAvatar/LetterAvatar";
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
import { View } from "react-native";

const HeaderMenu = () => {
  const menuRef = React.useRef(null);
  const { signOut } = useAuthStore();
  const user = useAuthStore((state) => state.user);

  return (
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
              className="rounded-full  w-[40] h-[40]"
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
                url: "https://coassemble.com/privacy-policy",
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
        <MenuItem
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
        </MenuItem>
        <MenuSeparator />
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
        <MenuItem key="Logout" textValue="logout" onPress={() => signOut()}>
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
          <MenuItemLabel
            size="sm"
            className="text-gray-500"
            // onPress={() => {
            //   console.log("press btn::");

            // }}
          >
            Logout
          </MenuItemLabel>
        </MenuItem>
      </Menu>
    </View>
  );
};

export default HeaderMenu;
