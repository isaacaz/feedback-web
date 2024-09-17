"use client";

import { Ellipsis } from "lucide-react";

import { cn } from "@/lib/utils";
import { Menu, getMenuList } from "@/data/menu-list";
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
import { Can } from "@/modules/ability/can";

type NavLinkProps = {
  menu: Menu;
  isOpen?: boolean;
};

const NavLink: React.FC<NavLinkProps> = (props) => {
  const { menu } = props;
  const { development, can } = menu;

  console.log(import.meta.env.VITE_PROD);
  if (development && import.meta.env.PROD) return null;

  if (!can) return <NavLinkItem {...props} />; //     <NavLinkItem {...props} />

  return (
    <Can I={can.action} a={can.module}>
      <NavLinkItem {...props} />
    </Can>
  );
};

const NavLinkItem: React.FC<NavLinkProps> = ({ menu, isOpen }) => {
  const { href, label, active, icon: Icon, submenus, visible } = menu;
  return (
    <>
      {visible === true ||
        (visible === undefined && (
          <>
            {submenus.length === 0 ? (
              <div className="w-full" key={href}>
                <TooltipProvider disableHoverableContent>
                  <Tooltip delayDuration={100}>
                    <TooltipTrigger asChild>
                      <Button
                        variant={active ? "secondary" : "ghost"}
                        className="w-full justify-start h-10"
                        asChild
                      >
                        <Link to={href}>
                          <span className={cn(isOpen === false ? "" : "mr-4")}>
                            <Icon size={18} />
                          </span>
                          <p
                            className={cn(
                              "max-w-[200px] truncate",
                              isOpen === false
                                ? "-translate-x-96 opacity-0"
                                : "translate-x-0 opacity-100"
                            )}
                          >
                            {label}
                          </p>
                        </Link>
                      </Button>
                    </TooltipTrigger>
                    {isOpen === false && (
                      <TooltipContent side="right">{label}</TooltipContent>
                    )}
                  </Tooltip>
                </TooltipProvider>
              </div>
            ) : (
              <div className="w-full" key={href}>
                <CollapseMenuButton
                  icon={Icon}
                  label={label}
                  active={active}
                  submenus={submenus}
                  isOpen={isOpen}
                />
              </div>
            )}
          </>
        ))}
    </>
  );
};

export default NavLink;
