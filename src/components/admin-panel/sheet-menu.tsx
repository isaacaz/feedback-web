import { MenuIcon, MessageCircleMore, PanelsTopLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Menu } from "@/components/admin-panel/menu";
import {
  Sheet,
  SheetHeader,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import DepartmentSwitcher from "./department-switcher";

export function SheetMenu() {
  return (
    <Sheet>
      <SheetTrigger className="lg:hidden" asChild>
        <Button className="h-8" variant="outline" size="icon">
          <MenuIcon size={20} />
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:w-72 px-3 h-full flex flex-col" side="left">
        <Button
          className="flex justify-center items-center w-full h-[2rem] "
          variant="link"
          asChild
        >
          <Link to="/" className="flex items-center gap-2 !text-foreground">
            <MessageCircleMore className="w-6 h-6 mr-1" />
            <h1 className="font-bold text-lg">FeedBack</h1>
          </Link>
        </Button>

        <div className=" px-4">
          <DepartmentSwitcher className="w-full" isOpen />
        </div>

        <Menu isOpen />
      </SheetContent>
    </Sheet>
  );
}
