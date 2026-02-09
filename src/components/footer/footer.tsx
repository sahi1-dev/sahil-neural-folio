import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-6 border-t border-border px-4 py-8 sm:flex-row sm:justify-between sm:gap-2 sm:py-6 md:px-6">
      
      {/* Social Media Buttons: Mobile par top par dikhane ke liye order-1 */}
      <div className="order-1 sm:order-2">
        <SocialMediaButtons />
      </div>

      {/* Navigation Links: Mobile par middle mein */}
      <nav className="flex flex-wrap justify-center gap-2 order-2 sm:order-3 sm:gap-6 z-10">
        {footer.map((link, index) => {
          const { title, href } = link;

          return (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={href}
              key={`l_${index}`}
            >
              {/* Mobile par button padding thodi kam ki hai */}
              <Button variant={"link"} className="h-auto p-1 sm:p-2 text-xs">
                {title}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* Copyright Text: Mobile par sabse niche order-3 */}
      <p className="text-xs text-gray-500 dark:text-gray-400 order-3 sm:order-1 text-center sm:text-left">
        © {year} {config.author}. All rights reserved.
      </p>
      
    </footer>
  );
}

export default Footer;