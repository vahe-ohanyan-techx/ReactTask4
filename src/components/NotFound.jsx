import React from "react";
import FuzzyText from "./FuzzyText";
const NotFound = () => {
  return (
    <React.Fragment>
      <div className="flex justify-center items-center mx-auto my-30 text-3xl">

      <FuzzyText
        baseIntensity={0.2}
        hoverIntensity={1}
        enableHover={true}
        >
        404 Not Found
      </FuzzyText>
        </div>
    </React.Fragment>
  );
};
export default NotFound;
