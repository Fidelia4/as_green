import { gammesData } from "./gamme";
import ellipse10 from "../../assets/Ellipse 10.png";
import ellipse from "../../assets/Ellipse.png";
import ellipse11 from "../../assets/Ellipse 11.png";
import ellipse12 from "../../assets/Ellipse 12.png";
import ellipse13 from "../../assets/Ellipse 13.png";

const bgImages = [ellipse10, ellipse11, ellipse, ellipse13, ellipse12];

export default function JusCocktailSection() {
  return (
    // Section Nos jus & cocktails
    <div className="max-w-7xl w-full mx-auto px-4 py-8">
      <div className=" mb-5">
        <h2 className="text-2xl sm:text-2xl font-[Nunito]  font-bold text-gray-800 inline-block relative">
          Nos jus & cocktails
          <div className="absolute top-8 left-0 right-0 h-2  bg-[#789103]"></div>
        </h2>
      </div>

      {/* Ligne avec cercles connectés */}
      <div className="relative">
        {/* Container des gammes */}
        <div className="grid grid-cols-2 mt-8 sm:grid-cols-3 lg:grid-cols-6 gap-2 item-center justify-center relative">
          {gammesData.map((gamme, index) => (
            <div key={gamme.id} className="flex flex-col items-center">
              <div
                className="relative z-10 w-16 h-16  flex items-center justify-center mb-4 shadow-md bg-cover bg-center"
                style={{ backgroundImage: `url(${bgImages[index]})` }}
              >
                <span
                  className={`text-xl sm:text-2xl font-bold ${gamme.textColor}`}
                >
                  {gamme.initials}
                </span>
              </div>
              <p className="text-sm sm:text-base font-medium text-gray-700">
                {gamme.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
