import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  AlignLeftOutlined,
  CloseOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { SearchOutlined } from "@ant-design/icons";
import { Avatar, Input, Layout, Menu } from "antd";
import type { MenuProps } from "antd";

import DashboardIcon from "../../assets/icons/dashboard.svg";
import AllUserIcon from "../../assets/icons/user.svg";
import RegistrationRequestsIcon from "../../assets/icons/registration.svg";
import OfferEventTourismIcon from "../../assets/icons/offers.svg";
import ReportedPinsIcon from "../../assets/icons/flag.svg";
import MessagesIcon from "../../assets/icons/messages.svg";
import NotificationsIcon from "../../assets/icons/notifications.svg";
import ConfigurationIcon from "../../assets/icons/configuration.svg";
import Logo from "../../assets/icons/Logo.svg";
import LogoutLogo from "../../assets/icons/logout.svg";

interface MenuItem {
  key: string;
  label: string;
  iconSrc: string;
}

const menuItems: MenuItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    iconSrc: DashboardIcon,
  },
  {
    key: "all-users",
    label: "All Users",
    iconSrc: AllUserIcon,
  },
  {
    key: "registration-requests",
    label: "Registration Requests",
    iconSrc: RegistrationRequestsIcon,
  },
  {
    key: "offers-events-tourism",
    label: "Offers/Events/Tourism",
    iconSrc: OfferEventTourismIcon,
  },
  {
    key: "reported-pins",
    label: "Reported Pins",
    iconSrc: ReportedPinsIcon,
  },
  {
    key: "messages",
    label: "Messages",
    iconSrc: MessagesIcon,
  },
  {
    key: "notifications",
    label: "Notifications",
    iconSrc: NotificationsIcon,
  },
  {
    key: "configuration",
    label: "Configuration",
    iconSrc: ConfigurationIcon,
  },
];

const HeaderComponent: React.FC = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [selectedKey, setSelectedKey] = useState<string>("dashboard");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const pathKey = location.pathname.replace("/", "") || "dashboard";
    setSelectedKey(pathKey);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const sidebarStyle: React.CSSProperties = {
    width: collapsed ? 0 : 300,
    height: "100vh",
    transition: "width 0.3s ease",
    zIndex: 1000,
    backgroundColor: "white",
    position: "fixed",
    top: 0,
    left: 0,
    overflow: "hidden",
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  };

  const handleMenuClick = ({ key }: { key: string }) => {
    setSelectedKey(key);
    setCollapsed(true);
    navigate(`/${key}`);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const sidebar = document.getElementById("sidebar");
      if (sidebar && !sidebar.contains(event.target as Node)) {
        setCollapsed(true);
      }
    };

    if (!collapsed) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [collapsed]);

  const menuPropsItems: MenuProps["items"] = menuItems.map((item) => {
    const isActive = selectedKey === item.key;
    const textColor = isActive ? "#000000" : "#565656";
    const bgColor = isActive ? "#007BFF1A" : "transparent";
    const borderStyle = isActive
      ? "1px solid #007BFF"
      : "1px solid transparent";

    return {
      key: item.key,
      label: (
        <div
          className="w-full"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            width: "100%",
            padding: "5px 14px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: 8,
            }}
          >
            <img 
              src={item.iconSrc} 
              alt={`${item.label} icon`}
              style={{ 
                width: 30, 
                height: 30,
                filter: isActive ? 'brightness(0) saturate(100%)' : 'brightness(0) saturate(100%) opacity(0.6)'
              }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ 
              color: textColor, 
              fontSize: 16, 
              fontWeight: isActive ? 500 : 400 
            }}>
              {item.label}
            </div>
          </div>
        </div>
      ),
      style: {
        background: bgColor,
        border: borderStyle,
        borderRadius: 6,
        padding: "10px 12px",
        marginBottom: 10,
      },
    };
  });

  return (
    <Layout>
      <>
        <div className="bg-white h-20 flex items-center px-6 fixed top-0 left-0 w-full z-50 border-b border-gray-200">
          <div className="flex items-center justify-between w-full max-w-full">
            <div className="flex items-center gap-3">
              <button
                aria-label="Go to dashboard"
                onClick={() => navigate("/")}
                className="flex items-center gap-3 focus:outline-none"
                style={{ cursor: "pointer" }}
              >
                <img src={Logo} alt="logo" className="w-9 h-9" />
                <span className="text-[#007BFF] font-semibold text-[22px] leading-6">
                  Haddaj
                </span>
              </button>
            </div>

            {/* Center: Search (centered) */}
            <div className="flex-1 flex justify-center px-4 lg:ml-40">
              <div className="w-full ">
                <Input
                  aria-label="Search"
                  placeholder="Search here..."
                  size="large"
                  prefix={<SearchOutlined  className="text-gray-400 mr-2" />}
                  className="!rounded-lg !h-12 !bg-[#F5F5F5] !border-none !shadow-none"
                  // style={{ boxShadow: "none" }}
                />
              </div>
            </div>

            {/* Right: Avatar, logout and mobile toggler */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-4">
                <Avatar size={36} icon={<UserOutlined />} />
                <button
                  aria-label="Sign out"
                  className="flex items-center"
                  style={{ background: "transparent", border: "none" }}
                >
                  <img src={LogoutLogo} alt="logout-icon" className="" />
                </button>
              </div>

              {/* Toggler for small screens */}
              <div className="block lg:hidden">
                <button
                  aria-label="Toggle sidebar"
                  onClick={toggleSidebar}
                  className="p-1 focus:outline-none"
                  style={{ background: "transparent", border: "none" }}
                >
                  <AlignLeftOutlined
                    style={{ color: "#007BFF", fontSize: 22 }}
                    aria-hidden
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
        {!collapsed && (
          <div
            className="fixed inset-0   bg-opacity-50 z-40 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
        <div
          style={sidebarStyle}
          id="sidebar"
          className={`fixed top-0 left-0 z-50 lg:hidden ${collapsed ? 'hidden' : 'block'}`}
        >
          <div className="h-full bg-white shadow-sm p-4 overflow-y-auto">
            <div className="pb-4 pt-2 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img src={Logo} alt="Logo" className="w-9 h-9" />
                <span className="text-[#007BFF] font-semibold text-[22px] leading-6">
                  Haddaj
                </span>
              </div>
              <CloseOutlined
                onClick={toggleSidebar}
                style={{
                  fontSize: "20px",
                  cursor: "pointer",
                  color: "#000",
                }}
              />
            </div>
            <div className="mb-4" />
            <Menu
              className="py-3 !pt-0 !bg-transparent !font-inter !border-none !font-medium !text-base"
              style={{ backgroundColor: "transparent" }}
              mode="inline"
              selectedKeys={[selectedKey]}
              items={menuPropsItems}
              onClick={handleMenuClick}
            />
          </div>
        </div>
      </>
    </Layout>
  );
};

export default HeaderComponent;