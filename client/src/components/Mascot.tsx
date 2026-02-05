import { motion } from "framer-motion";

interface MascotProps {
  size?: "sm" | "md" | "lg" | "xl";
  animate?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "w-20 h-20",
  md: "w-32 h-32",
  lg: "w-48 h-48",
  xl: "w-64 h-64",
};

export default function Mascot({
  size = "md",
  animate = true,
  className = "",
}: MascotProps) {
  const mascotUrl =
    "https://private-us-east-1.manuscdn.com/sessionFile/zAcjMHFXwh1XqC5QySyYNK/sandbox/hSHeYK1dfRv19ew5MEGQfl-img-1_1770262868000_na1fn_YXN0cm9ib3QtbWFzY290.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvekFjak1IRlh3aDFYcUM1UXlTeVlOSy9zYW5kYm94L2hTSGVZSzFkZlJ2MTlldzVNRUdRZmwtaW1nLTFfMTc3MDI2Mjg2ODAwMF9uYTFmbl9ZWE4wY201aWIzUXRiV0Z6WTI5MC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RfivO8xTjB58UbglnfedReoBHEHKeOIJhkDgrTZoIFlQu17Ol2HDgzc7wHCkaq6EO-l6C~8J0Zc~M4KMDK9PIv9sZmuqBBoVXPz~MzoqI-ePe-et-wV633dUwdX6HWBnvCJEJ9p3iOAydY9GZquakuzXjNshrIF4kb9jOuHBxD1nAOnqR5OVg0EHwrFig8DyF5mJIDQ4HdUA0kh4OuQl8GyWxhB4jmBh--5B5P1IjhomqTaDXOESWIwLPBY2QqucrazGP4s1TRl4MpsGt8-oXhT7HVgkI7RsU7tsAB~lZmHm5JrTpUy3R6gopR8kWAZgn0PxEeWj~PdP~IPZGwQGJw__";

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
      },
    },
  };

  return (
    <motion.div
      variants={animate ? pulseVariants : {}}
      animate={animate ? "animate" : "initial"}
      className={`${sizeMap[size]} ${className}`}
    >
      <motion.div
        variants={animate ? floatingVariants : {}}
        animate={animate ? "animate" : "initial"}
        className="w-full h-full"
      >
        <img
          src={mascotUrl}
          alt="Astrobot Mascot"
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </motion.div>
    </motion.div>
  );
}
