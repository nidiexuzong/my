"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiBilibili, SiTiktok, SiWechat } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "微信",
    href: `weixin://dl/chat?${config.social.wechat}`,
    icon: <SiWechat size={"24"} color={"#fff"} />,
  },
  {
    name: "哔哩哔哩",
    href: config.social.bilibili,
    icon: <SiBilibili size={"24"} color={"#fff"} />,
  },
  {
    name: "抖音",
    href: config.social.douyin,
    icon: <SiTiktok size={"24"} color={"#fff"} />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10">
      {show &&
        BUTTONS.map((button) => (
          <Link href={button.href} key={button.name} target="_blank">
            <Button variant={"ghost"}>{button.icon}</Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
