import React from "react";
import ananasCerti from "../../assets/ananascerti.png";
import iconCertification from "../../assets/iconcertification.png";
import remercier from "../../assets/remercier.png";

const CertificationItem = ({ icon, text }) => (
  <div className="flex items-center gap-5">
    <img src={icon} alt="certification icon" className="w-10 h-10" />
    <p className="font-montserrat font-semibold text-lg tracking-[.02em] text-[#222222]">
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
    <section className="w-full max-w-[1312px] h-auto md:h-[506px] flex flex-col md:flex-row items-center justify-center gap-[30px] my-10 px-4">
      {/* Left Side - Image */}
      <div className="w-full md:w-[641px] h-auto md:h-[466px] flex-shrink-0">
        <img
          src={ananasCerti}
          alt="Ananas certification"
          className="w-full h-full object-cover rounded-lg  border-[#74911D]"
        />
      </div>

      {/* Right Side - Content */}
      <div className="w-full md:w-[641px] h-auto md:h-[466px] flex flex-col justify-center gap-5">
        <h2 className="font-nunito text-[31px] leading-none tracking-[.05em] !text-[#789103] w-full md:w-[373px]">
          Nos certifications
        </h2>
        <div className="flex flex-col gap-5 w-full md:w-[601px]">
          {certifications.map((cert, index) => (
            <CertificationItem key={index} icon={cert.icon} text={cert.text} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certification;
