import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu } from "antd";
import type { MenuProps } from "antd";
import Sider from "antd/es/layout/Sider";
import type { MenuInfo } from "rc-menu/lib/interface";

import DashboardIcon from "../../assets/icons/dashboard.svg";
import AllUserIcon from "../../assets/icons/user.svg";
import RegistrationRequestsIcon from "../../assets/icons/registration.svg";
import OfferEventTourismIcon from "../../assets/icons/offers.svg";
import ReportedPinsIcon from "../../assets/icons/flag.svg";
import MessagesIcon from "../../assets/icons/messages.svg";
import NotificationsIcon from "../../assets/icons/notifications.svg";
import ConfigurationIcon from "../../assets/icons/configuration.svg";

interface MenuItem {
  key: string;
  label: string;
  iconSrc: string;
}

const items: MenuItem[] = [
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

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [current, setCurrent] = useState<string>("dashboard");

  useEffect(() => {
    const pathKey = location.pathname.replace("/", "") || "dashboard";
    setCurrent(pathKey);
  }, [location.pathname]);

  const handleClick = (e: MenuInfo): void => {
    setCurrent(e.key);
    navigate(`/${e.key}`);
  };

  const menuItems: MenuProps["items"] = items.map((item) => {
    const isActive = current === item.key;
    const textColor = isActive ? "#1F1F1F" : "#565656";
    const bgColor = isActive ? "#007BFF1A" : "transparent"; // Changed to #007BFF1A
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
            <div style={{ color: textColor, fontSize: 16, fontWeight: isActive ? 500 : 400 }}>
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
    <section className="fixed top-20 left-0 h-[calc(100vh-64px)] w-[300px] hidden lg:block z-40">
      <div className="h-full">
        <div className="bg-white h-full shadow-sm p-4">
          <Sider
            breakpoint="sm"
            width={270}
            className="h-full"
            style={{ backgroundColor: "transparent" }}
          >
            <div className="mb-4" />
            <Menu
              className="py-3 !pt-0 !bg-transparent !font-inter !border-none !font-medium !text-base"
              style={{ backgroundColor: "transparent" }}
              mode="inline"
              selectedKeys={[current]}
              onClick={handleClick}
              items={menuItems}
            />
          </Sider>
        </div>
      </div>
    </section>
  );
};

export default Sidebar;