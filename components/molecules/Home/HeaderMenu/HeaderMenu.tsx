import LetterAvatar from "@/components/atoms/Home/LetterAvatar/LetterAvatar";
import ProfileModal from "@/components/organisms/Home/ProfileModal/ProfileModal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Menu,
  MenuItem,
  MenuItemLabel,
  MenuSeparator,
} from "@/components/ui/menu";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { View } from "react-native";

const HeaderMenu = () => {
  const menuRef = React.useRef(null);
  const [showProfileModal, setShowProfileModal] = useState(false);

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
              <LetterAvatar name="Test User" />
            </Button>
          );
        }}
        className="rounded-2xl mr-2"
      >
        <MenuItem key="Add account" disabled textValue="Add account">
          <View>
            <LetterAvatar
              name="Test User"
              customClassName="w-[50] h-[50] mb-4"
            />
            <Text bold size="lg">
              Testing 011
            </Text>
            <Text size="sm" className="mt-[2]">
              Testing 011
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
          key="EditProfile"
          textValue="EditProfile"
          onPress={() => {
            setShowProfileModal(true);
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
            Edit profile
          </MenuItemLabel>
        </MenuItem>
        <MenuItem key="Logout" textValue="logout">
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
      {showProfileModal && (
        <ProfileModal
          isDrawerOpen={showProfileModal}
          setIsDrawerOpen={setShowProfileModal}
        />
      )}
    </View>
  );
};

export default HeaderMenu;
