import { useEffect, useState } from "react";

function BackgroundPortrait() {
  const [image, setImage] = useState("/profile.png");

  useEffect(() => {
    const load = () => {
      fetch(
        import.meta.env.DEV
          ? "/profile.json"
          : "/api/content?kind=profile",
        { cache: "no-store" }
      )
        .then((response) => response.json())
        .then((data) => setImage(data.backgroundImage || "/profile.png"))
        .catch(() => {});
    };

    load();
    window.addEventListener("focus", load);
    window.addEventListener("portfolio-profile-updated", load);

    return () => {
      window.removeEventListener("focus", load);
      window.removeEventListener("portfolio-profile-updated", load);
    };
  }, []);

  return (
    <img
      className="site-background-portrait"
      src={image}
      alt=""
      aria-hidden="true"
    />
  );
}

export default BackgroundPortrait;
