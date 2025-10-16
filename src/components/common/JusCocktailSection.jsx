import { gammesData } from "./gamme";

export default function JusCocktailSection() {
  return (
    // Section Nos jus & cocktails
    <div className="max-w-7xl w-full mx-auto px-4 py-12">
      <div className=" mb-5">
        <h2 className="text-2xl sm:text-3xl font-[Nunito] font-bold text-gray-800 inline-block relative">
          Nos jus & cocktails
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#247017]"></div>
        </h2>
      </div>

      {/* Ligne avec cercles connectés */}
      <div className="relative">
        {/* Ligne pointillée horizontale */}
        <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-gray-300 -translate-y-1/2 hidden sm:block"></div>

        {/* Container des gammes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 relative">
          {gammesData.map((gamme) => (
            <div key={gamme.id} className="flex flex-col items-center">
              <div
                className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mb-4 shadow-md ${gamme.bgColor}`}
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
