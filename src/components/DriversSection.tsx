import { Card } from "@/components/ui/card";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    className={className}
  >
    <g opacity="0.5" clipPath="url(#clip0_31352_954)">
      <path
        d="M16 4H8C5.79086 4 4 5.79086 4 8V16C4 18.2091 5.79086 20 8 20H16C18.2091 20 20 18.2091 20 16V8C20 5.79086 18.2091 4 16 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 7.5V7.501"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_31352_954">
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    className={className}
  >
    <g opacity="0.5" clipPath="url(#clip0_31352_959)">
      <path
        d="M18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 11V16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 8V8.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 16V11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 16V13C16 12.4696 15.7893 11.9609 15.4142 11.5858C15.0391 11.2107 14.5304 11 14 11C13.4696 11 12.9609 11.2107 12.5858 11.5858C12.2107 11.9609 12 12.4696 12 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_31352_959">
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const DriversSection = () => {
  const drivers = [
    { name: "Олександр", experience: "5 років", photo: "/avatar1.jpg", imageClass: "object-cover object-[center_30%] scale-[1.4]" },
    { name: "Володимир", experience: "7 років", photo: "/avatar1.jpg", imageClass: "object-cover object-[center_40%] scale-105" },
    { name: "Ірина", experience: "1 рік", photo: "/avatar1.jpg", imageClass: "object-cover object-[center_50%] scale-[1.4]" },
    { name: "Михайло", experience: "1 рік", photo: "/avatar1.jpg", imageClass: "object-cover object-[center_35%] scale-100" },
    { name: "Юлія", experience: "2 роки", photo: "/sigmund-jzz_3jWMzHA-unsplash 1.jpg", imageClass: "object-cover" },
  ];

  return (
    <div className="mb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">Наші водії</h2>
        <a href="#" className="text-sm md:text-base text-primary hover:underline font-bold">
          Усі водії (7)
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {drivers.map((driver) => (
          <Card key={driver.name} className="p-4 md:p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-muted mx-auto mb-3 md:mb-4 overflow-hidden relative">
              {driver.photo ? (
                <div className="w-full h-full">
                  <img
                    src={driver.photo}
                    alt={driver.name}
                    className={`w-full h-full ${driver.imageClass || "object-cover"}`}
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              )}
            </div>
            <h3 className="font-semibold text-foreground text-sm md:text-base mb-1">{driver.name}</h3>
            <p className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-3">Досвід роботи: {driver.experience}</p>
            <div className="flex items-center justify-center gap-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <InstagramIcon className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <LinkedInIcon className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DriversSection;
