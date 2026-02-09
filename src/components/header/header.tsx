"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { GitHubStarsButton } from "../ui/shadcn-io/github-stars-button";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  
  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000] px-4 md:px-10" // Mobile par padding thodi kam ki
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .8)" : "transparent",
      }}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0,
        duration: 0.8,
      }}
    >
      <div className={cn(styles.bar, "flex items-center justify-between w-full max-w-7xl mx-auto")}>
        
        {/* Logo/Author Name - Mobile par text thoda chota kiya */}
        <Link href="/" className="flex items-center justify-center shrink-0">
          <Button variant={"link"} className="text-sm md:text-md p-0 md:p-4">
            {config.author}
          </Button>
        </Link>

        {/* Right Side Container: Items ko mobile par manage karne ke liye */}
        <div className="flex items-center justify-end flex-1 gap-2 md:gap-4">
          
          <FunnyThemeToggle className="w-5 h-5 md:w-6 md:h-6 hidden md:flex" />
          
          <div className="scale-75 md:scale-100 origin-right">
            <OnlineUsers />
          </div>

          {config.githubUsername && config.githubRepo && (
            <div className="hidden sm:block"> {/* Mobile par bohot zyada bheed na ho isliye hidden on extra small */}
              <GitHubStarsButton
                username={config.githubUsername}
                repo={config.githubRepo}
                className="mr-2 md:mr-4"
              />
            </div>
          )}

          {/* Menu Button */}
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            className={cn(
              styles.el,
              "m-0 p-0 h-8 w-8 md:h-6 md:w-auto bg-transparent flex items-center justify-center"
            )}
          >
            {/* Desktop Label: Sirf md screen ke upar dikhega */}
            <div className="relative hidden md:flex items-center mr-2">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
                Close
              </motion.p>
            </div>

            {/* Burger Icon: Ye hamesha dikhega */}
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            ></div>
          </Button>
        </div>
      </div>

      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        className={styles.background}
      ></motion.div>
      
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;