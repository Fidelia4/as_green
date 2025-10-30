import React from "react";
import ananasCerti from "../../assets/ananascerti.png";
import iconCertification from "../../assets/iconcertification.png";
import remercier from "../../assets/remercier.png";

const CertificationItem = ({ icon, text }) => (
  <div className="flex items-center gap-4 sm:gap-5">
    <img src={icon} alt="certification icon" className="w-10 h-10" />
    <p className="font-montserrat font-semibold text-sm sm:text-lg tracking-[.02em] text-[#222222]">
      {text}
    </p>
  </div>
);

const Certification = () => {
  const certifications = [
    {
      icon: iconCertification,
      text: "Certification AMM",
    },
    {
      icon: iconCertification,
      text: "Certification ABSSA",
    },
    {
      icon: iconCertification,
      text: "Certification BIO pour les producteurs du cluster As.green",
    },
    {
      icon: iconCertification,
      text: "Certification HACCP",
    },
    {
      icon: iconCertification,
      text: "GLOBALG.A.P",
    },
    {
      icon: remercier,
      text: "Agrément UEMOA et CEDEAO",
    },
  ];

  return (
    <section className="w-full flex justify-center my-10 px-4">
      {/* Container principal centré */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 lg:gap-16">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={ananasCerti}
            alt="Ananas certification"
            className="w-full max-w-sm md:max-w-md object-cover rounded-lg"
          />
        </div>

        {/* Right Side - Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center gap-4">
          <h2 className="font-nunito text-[21px] sm:text-2xl leading-none tracking-[.05em] text-[#789103]">
            Nos certifications
          </h2>
          <div className="flex flex-col gap-2 sm:gap-3">
            {certifications.map((cert, index) => (
              <CertificationItem key={index} icon={cert.icon} text={cert.text} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;
