"use client";

import { Ellipsis } from "lucide-react";

import { cn } from "@/lib/utils";
import { getMenuList } from "@/data/menu-list";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CollapseMenuButton } from "@/components/admin-panel/collapse-menu-button";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Link, useLocation } from "react-router-dom";
import NavLink from "./nav-link";

interface MenuProps {
  isOpen: boolean | undefined;
}

export function Menu({ isOpen }: MenuProps) {
  const pathname = useLocation().pathname;
  const menuList = getMenuList(pathname);

  return (
    <ScrollArea className="[&>div>div[style]]:!block">
      <nav className="  w-full h-[calc(100vh-var(--header-height)-1rem)] px-4">
        <ul className="flex flex-col h-full  items-start space-y-1 ">
          {menuList.map(({ groupLabel, menus, visible }, index) => (
            <li
              className={cn("w-full", groupLabel && visible ? "pt-5" : "")}
              key={groupLabel}
            >
              {(visible === true || visible === undefined) && (
                <>
                  {(isOpen && groupLabel) || isOpen === undefined ? (
                    <p className="text-sm font-medium text-muted-foreground px-4 pb-2 max-w-[248px] truncate">
                      {groupLabel}
                    </p>
                  ) : !isOpen && isOpen !== undefined && groupLabel ? (
                    <TooltipProvider>
                      <Tooltip delayDuration={100}>
                        <TooltipTrigger className="w-full">
                          <div className="w-full flex justify-center items-center">
                            <Ellipsis className="h-5 w-5" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>{groupLabel}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ) : null}

                  <ul className="space-y-1">
                    {menus.map((menu, index) => (
                      <NavLink menu={menu} isOpen={isOpen} key={menu.label} />
                    ))}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </ScrollArea>
  );
}
