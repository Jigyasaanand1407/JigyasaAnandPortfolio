// import "./CaseStudyPage.scss";
// import { useParams } from "react-router-dom";

// import jivoDesktop from "../../assets/case-study/jivo-care.svg";
// import jivoLaptop from "../../assets/case-study/jivo-care-laptop.svg";
// import jivoTabletLg from "../../assets/case-study/jivo-care-ipad-pro.svg";
// import jivoTablet from "../../assets/case-study/jivo-care-ipad-mini.svg";
// import jivoMobileLg from "../../assets/case-study/jivo-care-iphone-lg.svg";
// import jivoMobile from "../../assets/case-study/jivo-care-iphone-sm.svg";

// import checkoutCaseStudy from "../../assets/case-study/checkout.svg";

// const caseStudies = {
//   healthcare: {
//     title: "Patient-First Healthcare",
//     desktop: jivoDesktop,
//     laptop: jivoLaptop,
//     tabletLg: jivoTabletLg,
//     tablet: jivoTablet,
//     mobileLg: jivoMobileLg,
//     mobile: jivoMobile,
//   },

//   checkout: {
//     title: "Checkout Experience",
//     // image: checkoutCaseStudy,
//   },
// };

// const CaseStudyPage = () => {
//   const { projectId } = useParams();
//   const project = caseStudies[projectId];

//   if (!project) {
//     return <div className="container py-5">Project not found.</div>;
//   }

//   // Projects with only one image use it at every screen size.
//   if (project.image) {
//     return (
//       <div className="case-study-page">
//         <img
//           src={project.image}
//           alt={`${project.title} case study`}
//           className="case-study-image"
//         />
//       </div>
//     );
//   }

//   return (
//     <div className="case-study-page">
//       <picture>
//         {/* Mobile: 390px and below */}
//         <source
//           media="(max-width: 390px)"
//           srcSet={project.mobile}
//         />

//         {/* Larger mobile: 391px–440px */}
//         <source
//           media="(max-width: 440px)"
//           srcSet={project.mobileLg}
//         />

//         {/* Small tablet: 441px–744px */}
//         <source
//           media="(max-width: 744px)"
//           srcSet={project.tablet}
//         />

//         {/* Larger tablet: 745px–1024px */}
//         <source
//           media="(max-width: 1024px)"
//           srcSet={project.tabletLg}
//         />

//         {/* Laptop: 1025px–1440px */}
//         <source
//           media="(max-width: 1440px)"
//           srcSet={project.laptop}
//         />

//         {/* Desktop: above 1440px */}
//         <img
//           src={project.desktop}
//           alt={`${project.title} case study`}
//           className="case-study-image"
//         />
//       </picture>
//     </div>
//   );
// };

// export default CaseStudyPage;

import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";
import "./CaseStudyPage.scss";

const HealthcareCaseStudy = lazy(
  () => import("../HealthcareCaseStudy/HealthcareCaseStudy"),
);
const KPHHealthcareCaseStudy = lazy(
  () => import("../KPHHealthcareCaseStudy/KPHHealthcareCaseStudy"),
);
const DesignSystemCaseStudy = lazy(
  () => import("../DesignSystemCaseStudy/DesignSystemCaseStudy"),
);
const EkaayaCaseStudy = lazy(
  () => import("../EkaayaCaseStudy/EkaayaCaseStudy"),
);
const CheezooWebCaseStudy = lazy(
  () => import("../CheezooWebCaseStudy/CheezooWebCaseStudy"),
);
const CheezooMobileCaseStudy = lazy(
  () => import("../CheezooMobileCaseStudy/CheezooMobileCaseStudy"),
);
const DeNoraCaseStudy = lazy(
  () => import("../DeNoraCaseStudy/DeNoraCaseStudy"),
);
const PantasignCaseStudy = lazy(
  () => import("../PantasignCaseStudy/PantasignCaseStudy"),
);
const TravelPowerCaseStudy = lazy(
  () => import("../TravelPowerCaseStudy/TravelPowerCaseStudy")
);
const TravelPowerLogoCaseStudy = lazy(
  () => import("../TravelPowerLogoCaseStudy/TravelPowerLogoCaseStudy")
);

const caseStudies = {
  healthcare: {
    title: "Patient-First Healthcare",
    Component: HealthcareCaseStudy,
  },
  kph: {
    title: "Checkout Experience",
    Component: KPHHealthcareCaseStudy,
  },
  designsystem: {
    title: "Checkout Experience",
    Component: DesignSystemCaseStudy,
  },
  ekaaya: {
    title: "Checkout Experience",
    Component: EkaayaCaseStudy,
  },
  cheezooweb: {
    title: "Checkout Experience",
    Component: CheezooWebCaseStudy,
  },
  cheezoomobile: {
    title: "Checkout Experience",
    Component: CheezooMobileCaseStudy,
  },
  denora: {
    title: "De Nora",
    Component: DeNoraCaseStudy,
  },
  pantasign: {
    title: "Pantasign",
    Component: PantasignCaseStudy,
  },
  travelpower: {
    title: "Travel Power",
    Component: TravelPowerCaseStudy,
  },
  travelpowerLogo: {
    title: "Travel Power Brand Identity",
    Component: TravelPowerLogoCaseStudy,
  },
};

const CaseStudyPage = () => {
  const { projectId } = useParams();
  const project = caseStudies[projectId];

  if (!project) {
    return <div className="container py-5">Project not found.</div>;
  }

  const ProjectComponent = project.Component;

  return (
    <div className="case-study-page">
      <Suspense
        fallback={<div className="container py-5 my-5 fs-100">Loading case study...</div>}
      >
        <ProjectComponent title={project.title} />
      </Suspense>
    </div>
  );
};

export default CaseStudyPage;
