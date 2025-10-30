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
    <div className="max-w-6xl w-full mx-auto px-4 py-12">
      {/* Titre aligné à gauche */}
      <div className="mb-8">
        <h2 className="text-2xl sm:text-2xl font-nunito font-bold text-gray-800 inline-block relative">
          Nos jus & cocktails
          <div className="absolute top-8 left-0 w-54 h-2 bg-[#789103]"></div>
        </h2>
      </div>

      {/* Conteneur principal centré */}
      <div className="flex justify-center items-center">
        {/* Grille des gammes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {gammesData.map((gamme, index) => (
            <div key={gamme.id} className="flex flex-col items-center">
              {/* Image de fond réduite */}
              <div
                className="relative z-20 w-[90px] h-[90px] sm:w-[80px] sm:h-[80px] flex items-center justify-center mb-3 bg-cover bg-center"
                style={{ backgroundImage: `url(${bgImages[index]})` }}
              >
                <span
                  className={`text-lg sm:text-xl font-bold ${gamme.textColor}`}
                >
                  {gamme.initials}
                </span>
              </div>
              {/* Nom du jus */}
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
