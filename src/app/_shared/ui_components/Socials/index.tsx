import React from "react";

interface Data {
  link: string;
  imgSrc: string;
}
const index = (props: Data) => {
  const { link, imgSrc } = props;
  if (!link) {
    return (
      <span aria-disabled="true" className="opacity-40 cursor-not-allowed">
        <img src={imgSrc} alt="" />
      </span>
    );
  }

  return (
    <a href={link}>
      {" "}
      <img src={imgSrc} alt="" />
    </a>
  );
};

export default index;
