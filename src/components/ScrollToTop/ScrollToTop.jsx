import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function toggleVisibility() {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }

    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    visible && (
      <button
        onClick={scrollTop}
        className="
          fixed
          bottom-8
          right-8
          z-50
          w-14
          h-14
          rounded-full
          bg-sky-500
          hover:bg-sky-600
          text-white
          shadow-lg
          hover:scale-110
          transition-all
          duration-300
        "
      >
        <FaArrowUp className="mx-auto" />
      </button>
    )
  );
}

export default ScrollToTop;