import React, { useEffect, useState } from "react";
import Button from "../../elements/Button";
import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => {
  const name = [
    "Software Developer",
    "Coder",
    "Problem Solver",
    "CS Student",
    "Full-Stack Enthusiast",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = name[index];
    let speed = isDeleting ? 80 : 150;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
      } else {
        setText(currentWord.substring(0, text.length - 1));
      }

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 1000);
      }

      if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % name.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, index]);

  return (
    <div className="relative text-white h-screen w-full font-mono px-10 md:px-20 lg:px-40 xl:px-50 flex flex-col items-center justify-center bg-grid-dark bg-black ">
      {/* glow */}
      <div className="absolute inset-0 bg-glow "></div>

      <div className="lg:w-3/5  flex flex-col gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-full  flex flex-col gap-6"
        >
          <h2 className="text-xl">// hello world</h2>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-100 to-blue-600 bg-clip-text text-transparent">
            I'm Deshring Parbo
          </h1>
          <h1 className="text-2xl text-gray-400">
            &gt; {text}
            <span className="animate-pulse">|</span>
          </h1>
          <p className="md:ext-lg font-normal">
            A passionate student building real-world projects and turning ideas
            into code. Currently exploring web development, open source, and
            everything in between.
          </p>
          <div className="flex items-center gap-10">
            <Button name="Get in Touch" />
            <Button name="View Projects" />
          </div>
          <div className="flex gap-5">
            <a href="##" className="text-cyan-300 hover:text-cyan-500">
              <Github />
            </a>
            <a href="##" className="text-cyan-300 hover:text-cyan-500">
              <Linkedin />
            </a>
            <a href="##" className="text-cyan-300 hover:text-cyan-500">
              <Mail />
            </a>
          </div>
        </motion.div>
      </div>
      <motion.a className="absolute animate-bounce bottom-10">
        <ChevronDown size={24} />
      </motion.a>
    </div>
  );
};

export default HeroSection;
