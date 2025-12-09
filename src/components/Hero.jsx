import profilePic from "../assets/Profile.jpg";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const container = (delay) => ({
    hidden: { x: -100, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.5, delay: delay },
    },
});

const Hero = () => {
    return (
        <div className="border-b border-neutral-900 pb-4 lg:mb-35">
            <div className="flex flex-wrap">
                <div className="w-full lg:w-1/2">
                    <div className="flex flex-col items-center lg:items-start">
                        <motion.h1
                            variants={container(0)}
                            initial="hidden"
                            animate="visible"
                            className="pb-16 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl"
                        >
                            Rushikesh Suryawanshi
                        </motion.h1>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="text-4xl  text-blue-800"
                            style={{ fontFamily: "cursive" }}
                        >
                            <Typewriter
                                words={["Software Developer", "Frontend Developer", "SQL Developer", "Software Tester"]}
                                loop={true}
                                cursor
                                cursorStyle="_"
                                typeSpeed={100}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </motion.div>
                        <motion.p
                            variants={container(1)}
                            initial="hidden"
                            animate="visible"
                            className="my-2 max-w-xl py-6 font-light tracking-tighter"
                        >
                        </motion.p>
                    </div>
                </div>
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="w-full lg:w-1/2 flex justify-center items-center lg:p-8"
                >
                    <img
                        src={profilePic}
                        alt="Profile"
                        className="max-w-full h-auto object-contain lg:max-h-[380px] lg:w-auto rounded-2xl opacity-70 shadow-xl shadow-blue-200"
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
