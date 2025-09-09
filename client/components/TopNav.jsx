"use client";

import Link from "next/link";
import { Menu } from "antd";
import {
  HomeOutlined,
  LoginOutlined,
  UserAddOutlined,
  LogoutOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useState, useEffect, useContext } from "react";
import { usePathname } from "next/navigation";
import { Context } from "../context";
import { authService } from "../services/authService";
import { useRouter } from "next/navigation";

export default function TopNav() {
  const [current, setCurrent] = useState("home");
  const pathname = usePathname();
  const { state, dispatch } = useContext(Context);
  const { user } = state;
  const router = useRouter();

  useEffect(() => {
    // Set current based on the current pathname
    if (pathname === "/") {
      setCurrent("home");
    } else if (pathname === "/login") {
      setCurrent("login");
    } else if (pathname === "/register") {
      setCurrent("register");
    }
  }, [pathname]);

  const handleLogout = async () => {
    dispatch({ type: "LOGOUT" });
    const response = await authService.logout();
    console.log("Logout user 1", response);
    console.log("Logout response:", response);
    if (response.success) {
      router.push("/login");
    }
  };

  const handleClick = (e) => {
    setCurrent(e.key);
  };
  const items = [
    {
      key: "home",
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
  ];

  if (!user) {
    items.push({
      key: "login",
      icon: <LoginOutlined />,
      label: <Link href="/login">Login</Link>,
    });
    items.push({
      key: "register",
      icon: <UserAddOutlined />,
      label: <Link href="/register">Register</Link>,
    });
  }

  if (user) {
    items.push({
      key: "user-menu",
      icon: <UserOutlined />,
      label: user.firstName + " " + user.lastName || user.email || "User",
      style: { marginLeft: "auto" },
      children: [
        {
          key: "logout",
          icon: <LogoutOutlined />,
          label: (
            <div
              style={{ cursor: "pointer" }}
              className="btn"
              onClick={handleLogout}
            >
              Logout
            </div>
          ),
        },
      ],
    });
  }
  return (
    <Menu
      mode="horizontal"
      items={items}
      onClick={handleClick}
      selectedKeys={[current]}
      style={{ display: "flex" }}
    />
  );
}
